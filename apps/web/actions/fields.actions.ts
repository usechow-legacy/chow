"use server";

import { authActionClient } from "@/lib/safe-action";
import { revalidateTag } from "next/cache";
import * as v from "valibot";
import { createField, deleteField, updateField } from "@/lib/services/fields.service";
import EntityTypes from "@/lib/types/entity-types";
import { FieldType } from "@/lib/enums/field-type.enum";
import { CreateFieldSchema, DeleteFieldSchema, UpdateFieldSchema } from "@chow/shared";

export const createFieldAction = authActionClient
  .metadata({ actionName: "createField", message: "Create new field" })
  .schema(CreateFieldSchema)
  .bindArgsSchemas<
    [project: v.StringSchema<string>, entityType: v.StringSchema<string>, entity: v.StringSchema<string>]
  >([
    v.string("Must provide a project physical name."),
    v.string("Must provide a valid entity type."),
    v.string("Must provide a entity physical name."),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, entityType, entity], ctx }) => {
    let fieldType = Number(parsedInput.fieldType);
    if (fieldType === FieldType.NUMBER && "isDecimal" in parsedInput && parsedInput.isDecimal) {
      fieldType = FieldType.DECIMAL_NUMBER;
    }

    const field = await createField({
      token: ctx.token,
      project,
      entityType,
      entity,
      field: { ...parsedInput, fieldType },
    });
    revalidateTag("entities");

    return field;
  });

export const updateFieldAction = authActionClient
  .metadata({ actionName: "updateField", message: "Update field" })
  .schema(UpdateFieldSchema)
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
        placeholder: "placeholder" in parsedInput ? parsedInput.placeholder : null,
      },
    });
    revalidateTag("entities");

    return field;
  });

export const deleteFieldAction = authActionClient
  .metadata({ actionName: "deleteField", message: "Delete field" })
  .schema(DeleteFieldSchema)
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
