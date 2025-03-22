"use server";

import { authActionClient } from "@/lib/safe-action";
import { deleteFieldSchema } from "@/schemas/field.schemas";
import { revalidateTag } from "next/cache";
import * as v from "valibot";
import { createField, deleteField, updateField } from "@/lib/services/fields.service";
import EntityTypes from "@/lib/types/entity-types";
import { FieldType } from "@/lib/enums/field-type.enum";
import { createFieldSchema, updateFieldSchema } from "@chow/shared";

export const createFieldAction = authActionClient
  .metadata({ actionName: "createField", message: "Create new field" })
  .schema(createFieldSchema)
  .bindArgsSchemas<
    [project: v.StringSchema<string>, entityType: v.StringSchema<string>, entity: v.StringSchema<string>]
  >([
    v.string("Must provide a project physical name."),
    v.string("Must provide a valid entity type."),
    v.string("Must provide a entity physical name."),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, entityType, entity], ctx }) => {
    const targetEntity = parsedInput.targetEntity ? Number(parsedInput.targetEntity) : undefined;
    const displayField = parsedInput.displayField ? Number(parsedInput.displayField) : undefined;

    let fieldType = Number(parsedInput.fieldType);
    if (fieldType === FieldType.NUMBER && parsedInput.isDecimal) {
      fieldType = FieldType.DECIMAL_NUMBER;
    }

    const field = await createField({
      token: ctx.token,
      project,
      entityType,
      entity,
      field: { ...parsedInput, fieldType, targetEntity, displayField },
    });
    revalidateTag("entities");

    return field;
  });

export const updateFieldAction = authActionClient
  .metadata({ actionName: "updateField", message: "Update field" })
  .schema(updateFieldSchema)
  .bindArgsSchemas<
    [
      project: v.StringSchema<string>,
      entityType: v.StringSchema<string>,
      entity: v.StringSchema<string>,
      field: v.StringSchema<string>,
    ]
  >([
    v.string("Must provide a project physical name."),
    v.string("Must provide a valid entity type."),
    v.string("Must provide a entity physical name."),
    v.string("Must provide a field physical name."),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, entityType, entity, fieldName], ctx }) => {
    const field = await updateField({
      token: ctx.token,
      project,
      entityType: entityType as EntityTypes,
      entity,
      field: fieldName,
      input: {
        logicalName: parsedInput.logicalName,
        description: parsedInput.description,
        placeholder: parsedInput.placeholder,
      },
    });
    revalidateTag("entities");

    return field;
  });

export const deleteFieldAction = authActionClient
  .metadata({ actionName: "deleteField", message: "Delete field" })
  .schema(deleteFieldSchema)
  .bindArgsSchemas<
    [project: v.StringSchema<string>, entityType: v.StringSchema<string>, entity: v.StringSchema<string>]
  >([
    v.string("Must provide a project physical name."),
    v.string("Must provide a valid entity type."),
    v.string("Must provide a entity physical name."),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, entityType, entity], ctx }) => {
    const field = await deleteField({ token: ctx.token, project, entityType, entity, field: parsedInput.field });
    revalidateTag("entities");

    return field;
  });
