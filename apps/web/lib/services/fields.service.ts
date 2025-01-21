import { UpdateFieldInput } from "@/schemas/field.schemas";
import { getApiUrl } from "../utils";
import { ActionError } from "../safe-action";
import { Field, FieldEntity } from "../entities/field.entity";
import EntityTypes from "../types/entity-types";
import { CreateFieldInput } from "@repo/shared";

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
  field: Omit<CreateFieldInput, "fieldType"> & { fieldType: number };
}) => {
  console.log({
    type: field.fieldType,
    logical_name: field.logicalName,
    physical_name: field.physicalName,
    description: field.description,
    placeholder: field.placeholder,
    required: field.required,
    multiple_values: field.hasMultipleValues,
  });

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
      description: undefined,
      placeholder: field.placeholder,
      required: field.required,
      multiple_values: field.hasMultipleValues,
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
  input: UpdateFieldInput;
}): Promise<Field> => {
  const response = await fetch(getApiUrl(`/${project}/entities/${entityType}/${entity}/fields/${field}`), {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      logical_name: input.logicalName,
      description: input.description,
      placeholder: input.placeholder,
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
