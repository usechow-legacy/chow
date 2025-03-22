"use server";

import { getApiUrl } from "../utils";
import { ActionError } from "../safe-action";
import EntityTypes from "../types/entity-types";
import { CreateFieldInput, Field, FieldEntity, FieldRaw, UpdateFieldInput } from "@chow/shared";
import { $fetch } from "../fetch";
import { getSession } from "../session";
import { logger } from "../logger";

export const getFields = async ({ project, entity }: { project: string; entity: string }): Promise<Array<Field>> => {
  const { accessToken: token } = await getSession();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await $fetch<Array<any>>(`/${project}/entities/models/${entity}/fields`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-cache",
    next: {
      tags: ["fields"],
    },
  });

  if (error) {
    logger.error({ message: "Error during fields fetch.", body: { data, error } });
    throw new Error("Error during fields fetch.");
  }

  return data.map((field: FieldRaw) => FieldEntity.fromRaw(field));
};

export const createField = async ({
  token,
  project,
  entityType,
  entity,
  field,
}: {
  token: string;
  project: string;
  entityType: string;
  entity: string;
  field: Omit<CreateFieldInput, "fieldType" | "targetEntity" | "displayField"> & {
    fieldType: number;
    targetEntity: number | undefined;
    displayField: number | undefined;
  };
}) => {
  const response = await fetch(getApiUrl(`/${project}/entities/${entityType}/${entity}/fields`), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      type: field.fieldType,
      logical_name: field.logicalName,
      physical_name: field.physicalName,
      description: field.description || undefined,
      placeholder: field.placeholder || undefined,
      required: field.required,
      multiple_values: field.hasMultipleValues,
      target: field.targetEntity,
      display_field: field.displayField,
      relation_type: field.relationType,
    }),
  });
  const body = await response.json();

  if (response.status === 409) {
    throw new ActionError("A field with this identifier already exists.");
  }

  if (!response.ok) {
    throw new ActionError("An error occured while creating field, please try again later.", {
      input: { project, entityType, entity, fieldType: field.fieldType, field },
      output: body,
    });
  }

  return FieldEntity.fromRaw(body);
};

export const updateField = async ({
  token,
  project,
  entityType,
  entity,
  field,
  input,
}: {
  token: string;
  project: string;
  entityType: EntityTypes;
  entity: string;
  field: string;
  input: Pick<UpdateFieldInput, "logicalName" | "description" | "placeholder">;
}): Promise<Field> => {
  const response = await fetch(getApiUrl(`/${project}/entities/${entityType}/${entity}/fields/${field}`), {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      logical_name: input.logicalName,
      description: input.description || undefined,
      placeholder: input.placeholder || undefined,
    }),
  });
  const body = await response.json();

  if (!response.ok) {
    throw new ActionError("An error occured while updating field, please try again later.", {
      input: { project, entityType, entity, field, data: input },
      output: body,
    });
  }

  return FieldEntity.fromRaw(body);
};

export const deleteField = async ({
  token,
  project,
  entityType,
  entity,
  field,
}: {
  token: string;
  project: string;
  entityType: string;
  entity: string;
  field: string;
}): Promise<Field> => {
  const response = await fetch(getApiUrl(`/${project}/entities/${entityType}/${entity}/fields/${field}`), {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const body = await response.json();

  if (!response.ok) {
    throw new ActionError("An error occured while deleting field, please try again later.", {
      input: { project, entityType, entity, field },
      output: body,
    });
  }

  return FieldEntity.fromRaw(body);
};
