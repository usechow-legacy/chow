import {
  Inject,
  Injectable,
  NotFoundException,
  Scope,
  UnprocessableEntityException,
} from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { difference } from 'lodash';
import { type RequestWithProjectAndEntityType } from 'src/common/types';
import { DatabaseService } from 'src/database/database.service';
import { Entity, getTableName } from 'src/entities/entities/entity.entity';
import { filtersMapping } from './lib/utils';
import { Filters, Pagination, Sorts } from './types/content.types';
import { FieldTypeEnum } from 'src/constants/fieldTypes';

@Injectable({ scope: Scope.REQUEST })
export class ContentRepository {
  constructor(
    @Inject(REQUEST)
    private request: RequestWithProjectAndEntityType,
    private readonly database: DatabaseService,
  ) {}

  async readOne(entity: Entity, id: number) {
    const [item] = await this.database.connection
      .withSchema(this.request.project.physical_name)
      .from(getTableName(entity.physicalName, this.request.params.entity_type))
      .select('*')
      .where({ id });

    if (!item) {
      throw new NotFoundException({
        message: 'Item not found.',
        input: {
          project: this.request.project,
          entityType: this.request.params.entity_type,
          entity,
          id,
        },
      });
    }

    return item;
  }

  async readAll(
    entity: Entity,
    pagination: Pagination,
    sorts: Sorts,
    filters: Filters,
  ) {
    // TODO: Handle relations
    let query = this.database.connection
      .withSchema(this.request.project.physical_name)
      .from(getTableName(entity.physicalName, this.request.params.entity_type))
      .select('*');

    if (sorts.length > 0) {
      sorts.forEach((sort) => {
        const field = entity.fields.find(
          (field) => field.physicalName == sort.field,
        );
        if (!field) {
          throw new UnprocessableEntityException({
            message: 'Sorting field not found in entity fields',
            input: { fields: entity.fields, got: sort },
            response: [`field '${sort.field}' not found`],
          });
        }
        if (field.type == FieldTypeEnum.MEDIA) {
          throw new UnprocessableEntityException({
            message: 'Sorting fields cannot be media',
            response: [`'${sort.field}' is a media field`],
            input: { sort, field },
          });
        }
        query = query.orderBy(sort.field, sort.order.toLowerCase());
      });
    } else {
      query = query.orderBy('id', 'asc');
    }

    filters.forEach((filter) => {
      const field = entity.fields.find((field) => field.physicalName == filter.field);
      if (!field) {
        throw new UnprocessableEntityException({
          message: 'Filtering field not found in entity fields',
          input: { fields: entity.fields, got: filter },
          response: [`field '${filter.field}' not found`],
        });
      }
      if (field?.type == FieldTypeEnum.MEDIA) {
        throw new UnprocessableEntityException({
          message: 'Cannot apply filters on media fields',
          response: [`'${filter.field}' is a media field`],
          input: { filter, field },
        });
      }

      const action = filtersMapping[filter.filter];
      if (!action) {
        throw new UnprocessableEntityException({
          message: 'Unknown filter',
          input: { filter },
          response: [`filter '${filter.filter}' not supported`],
        });
      }

      action({ query, field: filter.field, value: filter.value });
    });

    query
      .offset(pagination.page * pagination.limit)
      .limit(pagination.limit + 1);

    return query;
  }

  async createContent(entity: string, input: Record<string, unknown>) {
    const transaction = await this.database.connection.transaction();

    const [item] = await transaction
      .withSchema(this.request.project.physical_name)
      .into(getTableName(entity, this.request.params.entity_type))
      .insert(input)
      .returning('*');

    // TODO: Handle relations

    await transaction.commit();
    return item;
  }

  async updateContent(
    entity: Entity,
    id: number,
    fields: Record<string, unknown>,
  ) {
    const transaction = await this.database.connection.transaction();

    const hasFields = Object.keys(fields).length > 0;

    const [item] = hasFields
      ? await transaction
          .withSchema(this.request.project.physical_name)
          .table(
            getTableName(entity.physicalName, this.request.params.entity_type),
          )
          .update(fields)
          .where({ id })
          .returning('*')
      : await transaction
          .withSchema(this.request.project.physical_name)
          .table(
            getTableName(entity.physicalName, this.request.params.entity_type),
          )
          .where({ id });

    if (!item) {
      throw new NotFoundException({
        message: 'Item not found.',
        input: {
          project: this.request.project,
          entityType: this.request.params.entity_type,
          entity,
          id,
        },
      });
    }
    // TODO: Handle relations update

    await transaction.commit();
    return item;
  }

  async remove(entity: Entity, id: number) {
    const [item] = await this.database.connection
      .withSchema(this.request.project.physical_name)
      .from(getTableName(entity.physicalName, this.request.params.entity_type))
      .del()
      .where({ id })
      .returning('*');

    if (!item) {
      throw new NotFoundException({
        message: 'Item not found.',
        input: {
          project: this.request.project,
          entityType: this.request.params.entity_type,
          entity,
          id,
        },
      });
    }

    return item;
  }
}
