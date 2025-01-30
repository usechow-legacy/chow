import { EntityTypes } from "../enums";
import { Entity, EntityEntity, EntityRaw } from "./entity.entity";

export type SectionRaw = {
  id: number;
  logical_name: string;
  physical_name: string;
  entities: Array<EntityRaw> | null;
  entity_type: EntityTypes;
  created_at: string;
  updated_at: string;
};

export type Section = {
  id: number;
  logicalName: string;
  physicalName: string;
  entities: Array<Entity> | null;
  entityType: EntityTypes;
  createdAt: Date;
  updatedAt: Date;
};

export class SectionEntity {
  static fromRaw(section: SectionRaw): Section {
    return {
      id: section.id,
      logicalName: section.logical_name,
      physicalName: section.physical_name,
      entities: section.entities
        ? section.entities.map((entity) => EntityEntity.fromRaw(entity))
        : null,
      entityType: section.entity_type,
      createdAt: new Date(section.created_at),
      updatedAt: new Date(section.updated_at),
    };
  }

  static toRaw(section: Section): SectionRaw {
    return {
      id: section.id,
      logical_name: section.logicalName,
      physical_name: section.physicalName,
      entities: section.entities
        ? section.entities.map((entity) => EntityEntity.toRaw(entity))
        : null,
      entity_type: section.entityType,
      created_at: section.createdAt.toISOString(),
      updated_at: section.updatedAt.toISOString(),
    };
  }
}
