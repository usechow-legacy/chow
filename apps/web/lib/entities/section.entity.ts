import { Entity, EntityEntity, EntityRaw } from "./entity.entity";

export type SectionRaw = {
  id: number;
  logical_name: string;
  physical_name: string;
  section_for: string;
  entities?: Array<EntityRaw>;
  created_at: string;
  updated_at: string;
};

export type Section = {
  id: number;
  logicalName: string;
  physicalName: string;
  sectionFor: string;
  entities?: Array<Entity>;
  createdAt: Date;
  updatedAt: Date;
};

export default class SectionEntity {
  readonly id: number;
  readonly logicalName: string;
  readonly physicalName: string;
  readonly sectionFor: string;
  readonly entities?: Array<Entity>;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  constructor(entity: SectionEntity) {
    this.id = entity.id;
    this.logicalName = entity.logicalName;
    this.physicalName = entity.physicalName;
    this.sectionFor = entity.sectionFor;
    this.entities = entity.entities;
    this.createdAt = new Date(entity.createdAt);
    this.updatedAt = new Date(entity.updatedAt);
  }

  static fromJson(entity: SectionRaw): Section {
    return {
      id: entity.id,
      logicalName: entity.logical_name,
      physicalName: entity.physical_name,
      sectionFor: entity.section_for,
      entities: entity.entities?.map((entity) => EntityEntity.fromRaw(entity)),
      createdAt: new Date(entity.created_at),
      updatedAt: new Date(entity.updated_at),
    };
  }

  static toJson(entity: Section): SectionRaw {
    return {
      id: entity.id,
      logical_name: entity.logicalName,
      physical_name: entity.physicalName,
      section_for: entity.sectionFor,
      entities: entity.entities?.map((entity) => EntityEntity.toRaw(entity)),
      created_at: entity.createdAt.toISOString(),
      updated_at: entity.updatedAt.toISOString(),
    };
  }
}
