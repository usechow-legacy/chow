import { Entity, FieldType } from "@chow/shared";
import {
  BadRequestException,
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  Scope,
  UnprocessableEntityException,
} from "@nestjs/common";
import { REQUEST } from "@nestjs/core";
import { Knex } from "knex";
import { type RequestWithProjectAndEntityType } from "src/common/types";
import { getFieldTypeById } from "src/constants/fieldTypes";
import { DatabaseService } from "src/database/database.service";
import { getTableName } from "src/entities/entities/entity.entity";
import { filtersMapping } from "./lib/utils";
import { Filters, Pagination, Sorts } from "./types/content.types";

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
      .select("*")
      .where({ id });

    if (!item) {
      throw new NotFoundException({
        message: "Item not found.",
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
    let query = this.database.connection
      .withSchema(this.request.project.physical_name)
      .from(getTableName(entity.physicalName, this.request.params.entity_type))
      .select("*");

    if (sorts.length > 0) {
      sorts.forEach((sort) => {
        const field = entity.fields.find(
          (field) => field.physicalName == sort.field,
        );
        if (!field) {
          throw new NotFoundException({
            message: "Sorting field not found in entity fields",
            input: { fields: entity.fields, got: sort },
            response: [`field '${sort.field}' not found`],
          });
        }
        if (field.type == FieldType.MEDIA) {
          throw new UnprocessableEntityException({
            message: "Sorting fields cannot be media",
            response: [`'${sort.field}' is a media field`],
            input: { sort, field },
          });
        }
        query = query.orderBy(sort.field, sort.order.toLowerCase());
      });
    } else {
      query = query.orderBy("id", "asc");
    }

    filters.forEach((filter) => {
      const field = entity.fields.find(
        (field) => field.physicalName == filter.field,
      );
      if (!field) {
        throw new NotFoundException({
          message: "Filtering field not found in entity fields",
          input: { fields: entity.fields, got: filter },
          response: [`field '${filter.field}' not found`],
        });
      }
      if (field.type == FieldType.MEDIA) {
        throw new UnprocessableEntityException({
          message: "Cannot apply filters on media fields",
          response: [`'${filter.field}' is a media field`],
          input: { filter, field },
        });
      }

      const filterAction = filtersMapping[filter.filter];

      if (!filterAction) {
        throw new UnprocessableEntityException({
          message: "Unknown filter",
          input: { filter },
          response: [`filter '${filter.filter}' not supported`],
        });
      }

      if (
        filterAction.allowed.length > 0 &&
        !filterAction.allowed.includes(field.type)
      ) {
        throw new UnprocessableEntityException({
          message: "Incorrect usage of filter",
          response: [
            [
              `the filter '${filter.filter}' can only be used on the following field types: ${filterAction.allowed.map((t) => `'${getFieldTypeById(t).logicalName}'`).join(", ")}`,
            ],
          ],
          input: { filter, field, allowed: filterAction.allowed },
        });
      }

      let valid = true;
      switch (getFieldTypeById(field.type).jsVarType) {
        case "number":
          filter.value = +filter.value;
          if (isNaN(filter.value)) valid = false;
          break;
        case "boolean":
          filter.value =
            filter.value === "true"
              ? true
              : filter.value === "false"
                ? false
                : filter.value;
          if (typeof filter.value !== "boolean") valid = false;
          break;
        default:
          break;
      }

      if (!valid) {
        throw new UnprocessableEntityException({
          message: "Incorrect usage of filter",
          response: [
            `the filter '${filter.filter}' only accept '${getFieldTypeById(field.type).jsVarType}' value`,
          ],
          input: { filter, field, type: getFieldTypeById(field.type) },
        });
      }
      filterAction.action({
        query,
        field: filter.field,
        value: filter.value,
      });
    });

    query
      .offset(pagination.page * pagination.limit)
      .limit(pagination.limit + 1);

    return query;
  }

  async saveContentPrimitiveData(
    entity: string,
    data: Record<string, unknown>,
  ) {
    const transaction = await this.database.connection.transaction();

    const [item] = await transaction
      .withSchema(this.request.project.physical_name)
      .into(getTableName(entity, this.request.params.entity_type))
      .insert(data)
      .returning("*");

    if (!item) {
      throw new InternalServerErrorException({
        message: "Failed to save content primitive data",
        input: {
          entity,
          data,
          project: this.request.project,
          entityType: this.request.params.entity_type,
        },
      });
    }

    return [transaction, item];
  }

  async getRelationMetadata(
    field: number,
  ): Promise<{ id: number; table: string; target: string }> {
    const metadata = await this.database.connection
      .withSchema(this.request.project.physical_name)
      .from("relations")
      .select(
        "relations.id as id",
        "relations.relation_table as table",
        "entities.physical_name as target",
      )
      .where({ field })
      .join("entities", "relations.target ", "entities.id")
      .first();

    if (!metadata) {
      throw new InternalServerErrorException({
        message: "Error reading relation metadata",
        input: {
          field,
          project: this.request.project,
          entityType: this.request.params.entity_type,
        },
      });
    }

    return { id: metadata.id, table: metadata.table, target: metadata.target };
  }

  async readRelationDataByIds(
    entity: string,
    target: string,
    table: string,
    id: number,
  ) {
    return this.database.connection
      .withSchema(this.request.project.physical_name)
      .from(getTableName(target, this.request.params.entity_type))
      .select(`${getTableName(target, this.request.params.entity_type)}.*`)
      .join(
        table,
        `${getTableName(target, this.request.params.entity_type)}.id`,
        `${table}.${target}`,
      )
      .where({ [`${table}.${entity}`]: id });
  }

  async checkIfRelationItemsExists(
    targetEntityName: string,
    value: Array<number>,
  ) {
    const items = await this.database.connection
      .withSchema(this.request.project.physical_name)
      .from(getTableName(targetEntityName, this.request.params.entity_type))
      .select("id")
      .whereIn("id", value);

    if (items.length !== value.length) {
      throw new UnprocessableEntityException({
        message: `The specified IDs were not found in the ${targetEntityName}`,
        response: value,
      });
    }
  }

  async handleCreateOrUpdateRelationContent(
    transaction: Knex,
    relation: { id: number; table: string; target: string },
    value: Array<number>,
    entity: string,
    id: number,
  ) {
    await transaction
      .withSchema(this.request.project.physical_name)
      .from(relation.table)
      .where({ [entity]: id })
      .del();

    await transaction
      .withSchema(this.request.project.physical_name)
      .into(relation.table)
      .insert(value.map((item) => ({ [entity]: id, [relation.target]: item })))
      .returning("*");
  }

  async updateContent(
    entity: Entity,
    id: number,
    fields: Record<string, unknown>,
    relations: Record<string, unknown>,
  ) {
    const transaction = await this.database.connection.transaction();

    const hasFields = Object.keys(fields).length > 0;
    const hasRelations = Object.keys(relations).length > 0;

    if (!hasFields && !hasRelations) {
      throw new BadRequestException({
        message: "No fields or relations to update",
        response: ["At least one field or relation is required to update"],
        input: { fields, relations },
      });
    }

    const [item] = hasFields
      ? await transaction
          .withSchema(this.request.project.physical_name)
          .table(
            getTableName(entity.physicalName, this.request.params.entity_type),
          )
          .update(fields)
          .where({ id })
          .returning("*")
      : await transaction
          .withSchema(this.request.project.physical_name)
          .table(
            getTableName(entity.physicalName, this.request.params.entity_type),
          )
          .where({ id });

    if (!item) {
      throw new NotFoundException({
        message: "Item not found.",
        input: {
          project: this.request.project,
          entityType: this.request.params.entity_type,
          entity,
          id,
        },
      });
    }

    for (const [relationName, value] of Object.entries(relations)) {
      const relation = await this.getRelationMetadata(
        entity.fields.find((field) => field.physicalName === relationName).id,
      );

      if (!Array.isArray(value)) {
        throw new UnprocessableEntityException({
          message: "Invalid relation value",
          response: ["Relation value must be an array"],
          input: { relationName, value },
        });
      }

      await this.checkIfRelationItemsExists(relation.target, value);

      await this.handleCreateOrUpdateRelationContent(
        transaction,
        relation,
        value,
        entity.physicalName,
        id,
      );
    }

    await transaction.commit();
    return item;
  }

  async remove(entity: Entity, id: number) {
    const [item] = await this.database.connection
      .withSchema(this.request.project.physical_name)
      .from(getTableName(entity.physicalName, this.request.params.entity_type))
      .del()
      .where({ id })
      .returning("*");

    if (!item) {
      throw new NotFoundException({
        message: "Item not found.",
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
