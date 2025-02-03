"use server";

import MediaEntity, { Media, MediaRaw } from "@/lib/entities/media.entity";
import { Errors } from "@/lib/enums/errors.enum";
import { logger } from "@/lib/logger";
import { ActionError, authActionClient } from "@/lib/safe-action";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl, getErrorData } from "@/lib/utils";
import { updateMediaSchema } from "@/schemas/media.schemas";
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

export const addMedia: (project: string, data: FormData) => Promise<MutationResponse<"root" | "file">> = async (
  project: string,
  data: FormData,
) => {
  try {
    const session = await getSession();

    const file = data.get("file") as File;
    const name = data.get("name") as string;
    const description = data.get("description") as string;

    const response = await fetch(getApiUrl("/media/internal"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
      body: JSON.stringify({
        name: name,
        filename: file.name as string,
        description: description,
        size: file.size as number,
      }),
    });

    const body = (await response.json()) as { url: string };

    if (!response.ok) {
      logger.error(
        { context: "content.actions, addMedia", data: { status: response.status, body } },
        "Failed to add media",
      );
      return { success: false, message: "An error occured, please try again later." };
    }

    const upload = await fetch(body.url, {
      method: "PUT",
      body: file,
    });

    if (!upload.ok) {
      logger.error(
        { context: "content.actions, addMedia", data: { status: upload.status, body } },
        "Failed to upload file",
      );
      return { success: false, message: "An error occured, please try again later." };
    }

    revalidateTag("media");
    return { success: true };
  } catch (error) {
    logger.error(
      { context: "content.actions, addMedia", data: { project, error: getErrorData(error) } },
      "Error adding media",
    );
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const updateMedia = authActionClient
  .metadata({ actionName: "updateMedia", message: "Update media" })
  .schema(updateMediaSchema)
  .bindArgsSchemas<[project: v.StringSchema<string>, media: v.NumberSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.number("Must provide a media ID."),
  ])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project, media] }) => {
    const session = await getSession();

    const response = await fetch(getApiUrl(`/media/${media}`), {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
      body: JSON.stringify({
        name: parsedInput.name,
        description: parsedInput.description,
      }),
    });
    const body = await response.json();

    if (!response.ok) {
      throw new ActionError("Failed to update media", {
        success: false,
        request: { body: parsedInput },
        response: { status: response.status, body },
      });
    }

    revalidateTag("media");
    return { success: true, response: { status: response.status, body } };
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
