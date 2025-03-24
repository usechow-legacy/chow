"use server";

import MediaEntity, { Media, MediaRaw } from "@/lib/entities/media.entity";
import { Errors } from "@/lib/enums/errors.enum";
import { $fetch } from "@/lib/fetch";
import { logger } from "@/lib/logger";
import { ActionError, authActionClient } from "@/lib/safe-action";
import { updateMedia } from "@/lib/services/media.service";
import { getSession } from "@/lib/session";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl, getErrorData } from "@/lib/utils";
import { updateMediaSchema } from "@chow/shared";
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
      data: body.map(MediaEntity.fromJson),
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
    console.log({ parsedInput, project, id });
    const media = await updateMedia({ token, project, id, input: parsedInput });
    revalidateTag("media");

    console.log({ media });
    return media;
  });

export const deleteMedia = authActionClient
  .metadata({ actionName: "deleteMedia", message: "Delete media" })
  .bindArgsSchemas<[project: v.StringSchema<string>, media: v.NumberSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.number("Must provide a media ID."),
  ])
  .action(async ({ bindArgsParsedInputs: [project, media] }) => {
    const session = await getSession();

    const response = await fetch(getApiUrl(`/media/${media}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
    });

    if (!response.ok) {
      const body = await response.json();
      throw new ActionError("Failed to delete media", {
        success: false,
        request: { body: { project, media } },
        response: { status: response.status, body },
      });
    }

    revalidateTag("media");
    return { success: true, response: { status: response.status } };
  });
