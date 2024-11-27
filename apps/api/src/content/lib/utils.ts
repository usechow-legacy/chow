import {
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { Knex } from 'knex';
import { difference } from 'lodash';
import { ContentQueryParams, FilterInput } from '../types/content.types';
import RelationEnum from 'src/lib/types/relation.enum';
import { Field } from 'src/fields/entities/field.entity';
import { FieldTypeEnum } from 'src/constants/fieldTypes';

export const filtersMapping = {
  eq: (input: FilterInput) => input.query.where(input.field, input.value),
  neq: (input: FilterInput) => input.query.whereNot(input.field, input.value),
  co: (input: FilterInput) =>
    input.query.whereILike(input.field, `%${input.value}%`),
  nco: (input: FilterInput) =>
    input.query.whereNot(input.field, 'like', `%${input.value}%`),
  sw: (input: FilterInput) =>
    input.query.where(input.field, 'like', `${input.value}%`),
  ew: (input: FilterInput) =>
    input.query.where(input.field, 'like', `%${input.value}`),
  ex: (input: FilterInput) =>
    input.value === 'true'
      ? input.query.whereNotNull(input.field)
      : input.query.whereNull(input.field),
  gt: (input: FilterInput) => input.query.where(input.field, '>', input.value),
  gte: (input: FilterInput) =>
    input.query.where(input.field, '>=', input.value),
  lt: (input: FilterInput) => input.query.where(input.field, '<', input.value),
  lte: (input: FilterInput) =>
    input.query.where(input.field, '<=', input.value),
};

export const getRelatedContentQuery = async (
  knex: Knex,
  project: string,
  contentId: number,
  field: number,
) => {
  const query = knex.withSchema(project);

  query.from('relation_definitions');
  // Join to get the target model
  query.join('models', 'relation_definitions.model', 'models.id');
  // Join to get relations table
  query.join(
    'relations',
    'relation_definitions.id',
    'relations.relation_definition_id',
  );
  query
    .select(
      'models.physical_name as target_model',
      'relations.id_2 as content_id',
    )
    .where('relation_definitions.field_id', field)
    .where('relations.id_1', contentId);

  return query;
};

export const getRelationMetadata = async ({
  connection,
  schema,
  transaction,
  field,
}: {
  connection: Knex;
  schema: string;
  transaction: Knex.Transaction;
  field: string;
}): Promise<{
  id: number;
  source: string;
  target: string;
  type: RelationEnum;
  field: string;
  relationTable: string;
  displayField: string;
}> => {
  const relation = await connection
    .withSchema(schema)
    .transacting(transaction)
    .from('relations')
    .where({ field })
    .first();

  if (!relation) {
    throw new NotFoundException({
      message: 'Relation metadata not found',
      field,
    });
  }

  return {
    id: relation.id,
    source: relation.source_model,
    target: relation.destination_model,
    type: relation.type,
    field: relation.field,
    relationTable: relation.relation_table,
    displayField: relation.display_field,
  };
};

export const addRelationItems = async ({
  connection,
  project,
  transaction,
  item,
  field,
  data,
}: {
  connection: Knex;
  project: string;
  transaction: Knex.Transaction;
  item: number;
  field: string;
  data: Array<number>;
}) => {
  const relation = await getRelationMetadata({
    connection,
    schema: project,
    transaction,
    field,
  });

  const addedRelation = await connection
    .withSchema(project)
    .transacting(transaction)
    .into(relation.relationTable)
    .insert(
      data.map((value: number) => ({
        [relation.source]: item,
        [relation.target]: value,
      })),
    )
    .returning('*');

  return addedRelation;
};
