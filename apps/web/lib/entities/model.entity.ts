import FieldEntity, { Field, FieldRaw } from "./field.entity";

export type ModelRaw = {
  id: number;
  logical_name: string;
  physical_name: string;
  description: string;
  section_id: number;
  fields?: Array<FieldRaw> | null;
  created_at: string;
  updated_at: string;
};

export type Model = {
  id: number;
  logicalName: string;
  physicalName: string;
  description: string;
  sectionId: number;
  fields?: Array<Field> | null;
  createdAt: Date;
  updatedAt: Date;
};

export default class ModelEntity {
  readonly id: number;
  readonly logicalName: string;
  readonly physicalName: string;
  readonly description: string;
  readonly sectionId: number;
  fields?: Array<Field> | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  constructor(entity: ModelEntity) {
    this.id = entity.id;
    this.logicalName = entity.logicalName;
    this.physicalName = entity.physicalName;
    this.description = entity.description;
    this.sectionId = entity.sectionId;
    this.fields = entity.fields;
    this.createdAt = new Date(entity.createdAt);
    this.updatedAt = new Date(entity.updatedAt);
  }

  static fromJson(entity: ModelRaw): Model {
    return {
      id: entity.id,
      logicalName: entity.logical_name,
      physicalName: entity.physical_name,
      description: entity.description,
      sectionId: entity.section_id,
      fields: entity.fields?.map((field) => FieldEntity.fromJson(field)),
      createdAt: new Date(entity.created_at),
      updatedAt: new Date(entity.updated_at),
    };
  }

  static toJson(entity: Model): ModelRaw {
    return {
      id: entity.id,
      logical_name: entity.logicalName,
      physical_name: entity.physicalName,
      description: entity.description,
      section_id: entity.sectionId,
      fields: entity.fields?.map((field) => FieldEntity.toJson(field)),
      created_at: entity.createdAt.toISOString(),
      updated_at: entity.updatedAt.toISOString(),
    };
  }
}
