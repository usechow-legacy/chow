"use server";

import { Errors } from "@/lib/enums/errors.enum";
import { $fetch } from "@/lib/fetch";
import { logger } from "@/lib/logger";
import { ActionError, authActionClient } from "@/lib/safe-action";
import { deleteMedia, updateMedia } from "@/lib/services/media.service";
import { getSession } from "@/lib/session";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl, getErrorData, validate } from "@/lib/utils";
import { deleteMediaSchema, Media, MediaEntity, MediaRaw, updateMediaSchema } from "@chow/shared";
import { revalidateTag } from "next/cache";
import * as v from "valibot";

export const getMedia: (projectPhysicalName: string) => Promise<ServiceResponse<Array<Media>>> = async (
  projectPhysicalName: string,
) => {
  try {
    const session = await getSession();
    const response = await fetch(getApiUrl("/media"), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        project: projectPhysicalName,
      },
      cache: "no-store",
      next: { tags: ["media"] },
    });

    const body = (await response.json()) as Array<MediaRaw>;

    if (!response.ok) {
      logger.error(
        { context: "content.actions, getMedia", data: { status: response.status, body } },
        "Failed to fetch media",
      );
      throw new Error("Failed to fetch media");
    }

    return {
      success: true,
      data: body.map(MediaEntity.fromRaw),
    };
  } catch (error) {
    logger.error(
      { context: "content.actions, getMedia", data: { projectPhysicalName, error: getErrorData(error) } },
      "Error fetching media",
    );
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const uploadMedia: (
  project: string,
  input: { name: string; description: string; filename: string; size: number },
) => Promise<{ mediaId: number; uploadUrl: string }> = async (project, input) => {
  try {
    const session = await getSession();

    const { data, error } = await $fetch<{ id: number; url: string }>("/media/internal", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
      body: JSON.stringify({
        name: input.name,
        description: input.description,
        filename: input.filename,
        size: input.size,
      }),
    });

    if (error) {
      console.log(error);
      throw new Error("Failed to add media");
    }

    return { mediaId: data.id, uploadUrl: data.url };
  } catch (error) {
    logger.error(
      { context: "content.actions, addMedia", data: { project, error: getErrorData(error) } },
      "Error adding media",
    );
    throw error;
  }
};

export const updateMediaAction = authActionClient
  .metadata({ actionName: "updateMedia", message: "Update media" })
  .schema(updateMediaSchema)
  .bindArgsSchemas<[project: v.StringSchema<string>, id: v.NumberSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.number("Must provide a media ID."),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, id], ctx: { token } }) => {
    const media = await updateMedia({ token, project, id, input: parsedInput });
    revalidateTag("media");

    console.log({ media });
    return media;
  });

export type DeleteMediaActionState = {
  errors?: { root: string };
};

export const deleteMediaAction = async (prevState: DeleteMediaActionState | null, formData: FormData) => {
  try {
    const validation = validate<v.InferOutput<typeof deleteMediaSchema>, { root: string }>(
      formData,
      deleteMediaSchema,
    );
    if (validation.errors) {
      return { success: false, errors: validation.errors };
    }

    await deleteMedia({
      project: validation.data.project,
      id: validation.data.id,
    });

    revalidateTag("media");
  } catch (error) {
    if (error instanceof Error || error instanceof ActionError) {
      logger.error(error);
      return { success: false, errors: { root: "An error occured while deleting media." } };
    }
  }
  
  return { success: true, errors: { root: "" } };
};
