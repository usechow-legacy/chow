"use server";

import { logger } from "@/lib/logger";
import { ActionError, authActionClient } from "@/lib/safe-action";
import { getSession } from "@/lib/session";
import { Pagination } from "@/lib/types/pagination";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl, getErrorData } from "@/lib/utils";
import { deleteContentSchema } from "@/schemas/content.schemas";
import { revalidateTag } from "next/cache";
import * as v from "valibot";

export async function getContent(
  project: string,
  model: string,
  page: number,
  limit: number,
): Promise<
  ServiceResponse<{
    items: Array<Record<string, unknown>>;
    pagination: Pagination;
  }>
> {
  try {
    const session = await getSession();
    const response = await fetch(getApiUrl(`/content/${model}?page=${page}&limit=${limit}`), {
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
    });
    const body = await response.json();

    if (!response.ok) {
      logger.error(
        { context: "content.actions, getContent", data: { status: response.status, body } },
        "Failed to fetch content",
      );
      throw new Error("Failed to fetch content");
    }

    return { success: true, data: { items: body.data, pagination: body.pagination } };
  } catch (error) {
    logger.error({ context: "content.actions, getContent", error: getErrorData(error) }, "Error fetching content");
    return { success: false };
  }
}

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

export const createContent = authActionClient
  .metadata({ actionName: "createContent", message: "Create content" })
  .schema(v.any())
  .bindArgsSchemas<[project: v.StringSchema<string>, model: v.StringSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.string("Must provide a model physical name."),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, model] }) => {
    const session = await getSession();
    const response = await fetch(getApiUrl(`/content/${model}`), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "Content-Type": "application/json",
        project,
      },
      body: JSON.stringify(parsedInput),
      cache: "no-store",
    });
    const body = await response.json();

    if (!response.ok) {
      throw new ActionError("Failed to create content", {
        success: false,
        request: { body: parsedInput },
        response: { status: response.status, body },
      });
    }

    revalidateTag("content");
    return { success: true, response: { status: response.status, body } };
  });

export const updateContent = authActionClient
  .metadata({ actionName: "updateContent", message: "Update content" })
  .schema(v.any())
  .bindArgsSchemas<[project: v.StringSchema<string>, model: v.StringSchema<string>, id: v.NumberSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.string("Must provide a model physical name."),
    v.number("Must provide a content ID."),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, model, id] }) => {
    const session = await getSession();

    const response = await fetch(getApiUrl(`/content/${model}/${id}`), {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "Content-Type": "application/json",
        project,
      },
      body: JSON.stringify(parsedInput),
      cache: "no-store",
    });
    const body = await response.json();

    if (!response.ok) {
      throw new ActionError("Failed to update content", {
        success: false,
        request: { body: parsedInput },
        response: { status: response.status, body },
      });
    }

    revalidateTag("content");
    return { success: true, response: { status: response.status, body } };
  });

export const deleteContent = authActionClient
  .metadata({ actionName: "deleteContent", message: "Delete content" })
  .schema(deleteContentSchema)
  .bindArgsSchemas<[v.StringSchema<string>, v.StringSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.string("Must provide a model physical name"),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, model] }) => {
    const session = await getSession();
    const response = await fetch(getApiUrl(`/content/${model}/${parsedInput.id}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
      cache: "no-store",
    });

    const body = await response.json();

    if (!response.ok) {
      throw new ActionError("Failed to delete content", {
        success: false,
        request: { body: parsedInput },
        response: { status: response.status, body },
      });
    }

    revalidateTag("content");
    return { success: true, response: { status: response.status, body } };
  });
