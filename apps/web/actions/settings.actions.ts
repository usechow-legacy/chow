"use server";

import { ApiKey, ApiKeyEntity, ApiKeyRaw } from "@/lib/entities/api-key.entity";
import { Errors } from "@/lib/enums/errors.enum";
import { logger } from "@/lib/logger";
import { ActionError, authActionClient } from "@/lib/safe-action";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl, getErrorData } from "@/lib/utils";
import { createApiKeySchema } from "@/schemas/settings.schemas";
import { revalidateTag } from "next/cache";
import * as v from "valibot";

export const getApiKeys: (project: string) => Promise<ServiceResponse<Array<ApiKey>>> = async (project: string) => {
  try {
    const session = await getSession();

    const response = await fetch(getApiUrl(`/${project}/settings/api-keys`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    const body = await response.json();

    if (!response.ok) {
      logger.error(
        {
          context: "settings.actions, getApiKeys",
          data: { status: response.status, body },
        },
        "Failed to fetch API keys",
      );
      throw new Error("Failed to fetch API keys");
    }

    return { success: true, data: (body as Array<ApiKeyRaw>).map(ApiKeyEntity.fromJson) };
  } catch (error) {
    logger.error(
      {
        context: "settings.actions, getApiKeys",
        error: getErrorData(error),
      },
      "Error fetching API keys",
    );
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const createApiKey = authActionClient
  .metadata({ actionName: "createApiKey", message: "Create API key" })
  .schema(createApiKeySchema)
  .bindArgsSchemas<[project: v.StringSchema<string>]>([v.string("Must provide a project physical name.")])
  .action(async ({ parsedInput: { name, description }, bindArgsParsedInputs: [project] }) => {
    const session = await getSession();

    const response = await fetch(getApiUrl(`/${project}/settings/api-keys`), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, description }),
    });
    const body = await response.json();

    if (!response.ok) {
      throw new ActionError("Failed to create API key", {
        success: false,
        request: { body: { name, description } },
        response: { status: response.status, body },
      });
    }

    revalidateTag("settings");
    return { success: true, data: ApiKeyEntity.fromJson(body as ApiKeyRaw) };
  });

export const deleteApiKey = authActionClient
  .metadata({ actionName: "deleteApiKey", message: "Delete API key" })
  .bindArgsSchemas<[project: v.StringSchema<string>, apiKey: v.NumberSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.number("Must provide an API key ID."),
  ])
  .action(async ({ bindArgsParsedInputs: [project, apiKey], ctx }) => {
    const response = await fetch(getApiUrl(`/${project}/settings/api-keys/${apiKey}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${ctx.token}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const body = await response.json();

      throw new ActionError("Failed to delete API key", {
        success: false,
        request: { body: { project, id: apiKey } },
        response: { status: response.status, body },
      });
    }

    revalidateTag("settings");
    return { success: true };
  });
export const updateApiKey: (
  projectPhysicalName: string,
  apiKeyId: number,
  apiKeyName: string,
  apiKeyDescription: string,
) => Promise<MutationResponse<"root" | "apikey", ApiKey>> = async (
  projectPhysicalName: string,
  apiKeyId: number,
  apiKeyName: string,
  apiKeyDescription: string,
) => {
  try {
    const session = await getSession();

    const response = await fetch(getApiUrl(`/${projectPhysicalName}/settings/api-keys/${apiKeyId}`), {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: apiKeyName, description: apiKeyDescription }),
    });

    const data: ApiKeyRaw | unknown = await response.json();

    if (response.status === 200) {
      revalidateTag("media");
      return { success: true, data: ApiKeyEntity.fromJson(data as ApiKeyRaw) };
    }

    logger.error(
      {
        context: "settings.actions, updateApiKey",
        data: { status: response.status, data },
      },
      "Failed to update API key",
    );

    throw new Error("Failed to update API key");
  } catch (error) {
    logger.error(
      {
        context: "settings.actions, updateApiKey",
        error: getErrorData(error),
      },
      "Error updating API key",
    );
    return { success: false, message: Errors.SERVER_ERROR };
  }
};
