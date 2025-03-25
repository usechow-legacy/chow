"use server";

import { logger } from "@/lib/logger";
import { authActionClient } from "@/lib/safe-action";
import { createContent, deleteContent, updateContent } from "@/lib/services/content.service";
import { getSession } from "@/lib/session";
import { EntityTypesEnum } from "@/lib/types/entity-types";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl, getErrorData } from "@/lib/utils";
import { deleteContentSchema } from "@/schemas/content.schemas";
import { revalidateTag } from "next/cache";
import * as v from "valibot";

export async function getRelationContent(
  project: string,
  field: string,
  displayField: string,
  query: string,
): Promise<ServiceResponse<Array<Record<string, unknown>>>> {
  try {
    const session = await getSession();
    const response = await fetch(getApiUrl(`/content/relation/${field}?${displayField}[co]=${query}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
      cache: "no-store",
    });

    const body = await response.json();

    if (!response.ok) {
      logger.error(
        { context: "content.actions, getRelationContent", data: { status: response.status, body } },
        "Failed to fetch relation content",
      );
      throw new Error("Failed to fetch relation content");
    }

    return {
      success: true,
      data: body.data,
    };
  } catch (error) {
    logger.error(
      { context: "content.actions, getRelationContent", error: getErrorData(error) },
      "Error fetching relation content",
    );
    return { success: false };
  }
}

export const createContentAction = authActionClient
  .metadata({ actionName: "createContent", message: "Create content" })
  .schema(v.any())
  .bindArgsSchemas<[project: v.StringSchema<string>, entity: v.StringSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.string("Must provide a entity physical name."),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, entity], ctx: { token } }) => {
    const content = await createContent({
      token,
      project,
      entityType: EntityTypesEnum.MODELS,
      entity,
      input: parsedInput,
    });
    revalidateTag("content");

    return content;
  });

export const updateContentAction = authActionClient
  .metadata({ actionName: "updateContent", message: "Update content" })
  .schema(v.any())
  .bindArgsSchemas<
    [
      project: v.StringSchema<string>,
      entity: v.StringSchema<string>,
      id: v.NumberSchema<string>,
      originalValue: v.AnySchema,
    ]
  >([
    v.string("Must provide a project physical name."),
    v.string("Must provide a entity physical name."),
    v.number("Must provide a content ID."),
    v.any(),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, entity, id, originalValue], ctx: { token } }) => {
    const modifiedInput = Object.entries(parsedInput).reduce(
      (acc, [key, value]) => (value != originalValue[key] ? { ...acc, [key]: value } : { ...acc }),
      {},
    );

    // If we don't update at least one value, the backend will throw an exception
    if (Object.keys(modifiedInput).length == 0) return;

    const content = await updateContent({
      token,
      project,
      type: EntityTypesEnum.MODELS,
      entity,
      id,
      input: modifiedInput,
    });
    revalidateTag("content");

    return content;
  });

export const deleteContentAction = authActionClient
  .metadata({ actionName: "deleteContent", message: "Delete content" })
  .schema(deleteContentSchema)
  .bindArgsSchemas<[project: v.StringSchema<string>, entity: v.StringSchema<string>, id: v.NumberSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.string("Must provide a entity physical name"),
    v.number("Must provide a content ID."),
  ])
  .action(async ({ bindArgsParsedInputs: [project, entity, id], ctx: { token } }) => {
    const content = await deleteContent({ token, project, type: EntityTypesEnum.MODELS, entity, id });

    revalidateTag("content");
    return content;
  });
