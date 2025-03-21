import { RelationType } from "../enums";
import { FieldType } from "../enums/field-types.enum";

export type Field = {
  id: number;
  logicalName: string;
  physicalName: string;
  type: FieldType;
  entity: number;
  description: string | null;
  placeholder: string | null;
  required: boolean;
  multipleValues: boolean;
  sourceField: number | null;
  target: number | null;
  displayField: number | null;
  relationType: RelationType | null;
  createdAt: string;
  updatedAt: string;
};

export type FieldRaw = {
  id: number;
  logical_name: string;
  physical_name: string;
  type: number;
  entity: number;
  description: string | null;
  placeholder: string | null;
  required: boolean;
  multiple_values: boolean;
  source_field: number | null;
  target: number | null;
  display_field: number | null;
  relation_type: string | null;
  created_at: string;
  updated_at: string;
};

export class FieldEntity {
  static fromRaw(field: FieldRaw): Field {
    return {
      id: field.id,
      logicalName: field.logical_name,
      physicalName: field.physical_name,
      type: field.type,
      entity: field.entity,
      description: field.description,
      placeholder: field.placeholder,
      required: field.required,
      multipleValues: field.multiple_values,
      sourceField: field.source_field,
      target: field.target,
      displayField: field.display_field,
      relationType: field.relation_type as RelationType | null,
      createdAt: field.created_at,
      updatedAt: field.updated_at,
    };
  }

  static toRaw(field: Field): FieldRaw {
    return {
      id: field.id,
      logical_name: field.logicalName,
      physical_name: field.physicalName,
      type: field.type,
      entity: field.entity,
      description: field.description,
      placeholder: field.placeholder,
      required: field.required,
      multiple_values: field.multipleValues,
      source_field: field.sourceField,
      target: field.target,
      display_field: field.displayField,
      relation_type: field.relationType,
      created_at: field.createdAt,
      updated_at: field.updatedAt,
    };
  }
}
