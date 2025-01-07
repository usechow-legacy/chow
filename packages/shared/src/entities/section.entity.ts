import { EntityTypes } from "../enums";

export type SectionRaw = {
  id: number;
  logical_name: string;
  physical_name: string;
  entity_type: EntityTypes;
  created_at: string;
  updated_at: string;
};

export type Section = {
  id: number;
  logicalName: string;
  physicalName: string;
  entityType: EntityTypes;
  createdAt: Date;
  updatedAt: Date;
};

export class SectionEntity {
  static fromRaw(entity: SectionRaw): Section {
    return {
      id: entity.id,
      logicalName: entity.logical_name,
      physicalName: entity.physical_name,
      entityType: entity.entity_type,
      createdAt: new Date(entity.created_at),
      updatedAt: new Date(entity.updated_at),
    };
  }

  static toRaw(entity: Section): SectionRaw {
    return {
      id: entity.id,
      logical_name: entity.logicalName,
      physical_name: entity.physicalName,
      entity_type: entity.entityType,
      created_at: entity.createdAt.toISOString(),
      updated_at: entity.updatedAt.toISOString(),
    };
  }
}
