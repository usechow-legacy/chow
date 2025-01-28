import { fieldSchemas } from "@/schemas/content.schemas";
import { type ClassValue, clsx } from "clsx";
import slugify from "slugify";
import { twMerge } from "tailwind-merge";
import * as v from "valibot";
import { Field } from "./entities/field.entity";
import { Entity, EntityTypes, EntityTypesEnum, Section } from "@chow/shared";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getApiUrl(path: string): string {
  return `${process.env.API_URL}/v1${path}`.replaceAll("'", "");
}

export function getUUIDSlug(value: string): string {
  if (!value || value === "") {
    return "";
  }

  return slugify(value, {
    lower: true,
    strict: true,
    trim: true,
  });
}

export const getEntityTypeLabel = (entityType: string) => {
  return `${entityType.charAt(0).toUpperCase()}${entityType.slice(1)}` as EntityTypes;
};

export function getValueSlug(value: string): string {
  if (!value || value === "") {
    return "";
  }

  return slugify(value.replaceAll(" ", "_").toLowerCase(), {
    remove: /[^a-z0-9_]/g,
    trim: true,
  });
}

export function filterObjectUndefinedValues(input: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(input).filter(([k, v]) => v));
}

export function getErrorData(error: unknown): Record<string, unknown> {
  if (error instanceof Error) {
    return {
      name: error.name,
      message: error.message,
      stack: error.stack,
    };
  }

  return {
    name: "UnknownError",
    message: String(error),
  };
}

const getFieldFormatter = (field: Field) => {
  const formatter = fieldSchemas[field.type]({ name: field.logicalName, required: field.required });
  return formatter;
};

export const getContentValidator = (fields: Array<Field>) => {
  let schema = v.object({});
  fields?.forEach((field) => {
    schema = v.object({
      ...schema.entries,
      [field.physicalName]: getFieldFormatter(field),
    });
  });

  return schema;
};

export function linkEntitiesToSections(sections: Array<Section>, entities: Array<Entity>) {
  const noSection: Section = {
    id: 0,
    logicalName: "No Section",
    physicalName: "no_section",
    entities: [],
    entityType: EntityTypesEnum.PAGES,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const sectionsWithEntities: Array<Section> = sections.map((section) => ({
    ...section,
    entities: [],
  }));
  const sectionsMap = new Map(sectionsWithEntities.map((section) => [section.id, section]));

  entities.forEach((entity) => {
    if (noSection.entities !== null && entity.section === null) {
      noSection.entities.push(entity);
    }

    const section = entity.section && sectionsMap.has(entity.section) ? sectionsMap.get(entity.section) : null;

    if (section && section.entities) {
      section.entities.push(entity);
    }
  });

  return [noSection, ...sectionsWithEntities];
}
