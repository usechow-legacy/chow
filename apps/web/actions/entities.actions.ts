"use server";

import * as v from "valibot";
import { authActionClient } from "@/lib/safe-action";
import { updateEntityDescriptionSchema, updateEntityLogicalNameSchema } from "@/schemas/entity.schema";
import { createEntity, updateEntity } from "@/lib/services/entities.service";
import EntityTypes from "@/lib/types/entity-types";
import { revalidateTag } from "next/cache";
import { createEntitySchema } from "@repo/shared";

export const createEntityAction = authActionClient
  .metadata({ actionName: "createEntity", message: "Create entity" })
  .schema(createEntitySchema)
  .bindArgsSchemas<[project: v.StringSchema<string>, type: v.StringSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.string("Must provide a valid entity type."),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, type], ctx: { token } }) => {
    console.log(parsedInput, project, type, token);
    const entity = await createEntity({
      token,
      project,
      type: type as EntityTypes,
      entity: {
        logicalName: parsedInput.logicalName,
        physicalName: parsedInput.physicalName,
        description: parsedInput.description || null,
        section: parsedInput ? parseInt(parsedInput.section!) : null,
      },
    });
    revalidateTag("entities");

    return entity;
  });

export const updateEntityLogicalNameAction = authActionClient
  .metadata({
    actionName: "updateEntityLogicalName",
    message: "Update entity logical name",
  })
  .schema(updateEntityLogicalNameSchema)
  .bindArgsSchemas<[project: v.StringSchema<string>, type: v.StringSchema<string>, name: v.StringSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.string("Must provide a valid entity type."),
    v.string("Must be a valid entity name."),
  ])
  .action(async ({ parsedInput: { logicalName }, bindArgsParsedInputs: [project, type, name], ctx: { token } }) => {
    const entity = await updateEntity({
      token,
      project,
      type: type as EntityTypes,
      entityPhysicalName: name,
      data: { logicalName },
    });
    revalidateTag("entities");

    return entity;
  });

export const updateEntityDescriptionAction = authActionClient
  .metadata({
    actionName: "updateEntitydescription",
    message: "Update entity description",
  })
  .schema(updateEntityDescriptionSchema)
  .bindArgsSchemas<[project: v.StringSchema<string>, type: v.StringSchema<string>, name: v.StringSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.string("Must provide a valid entity type."),
    v.string("Must be a valid entity name."),
  ])
  .action(async ({ parsedInput: { description }, bindArgsParsedInputs: [project, type, name], ctx: { token } }) => {
    const entity = await updateEntity({
      token,
      project,
      type: type as EntityTypes,
      entityPhysicalName: name,
      data: { description },
    });
    revalidateTag("entities");

    return entity;
  });
