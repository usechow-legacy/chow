"use server";

import { Media, MediaEntity, MediaRaw, UpdateMediaInput } from "@chow/shared";
import { $fetch } from "../fetch";
import { logger } from "../logger";
import { ActionError } from "../safe-action";
import { getSession } from "../session";
import { getApiUrl } from "../utils";

export const getMedia = async ({ project }: { project: string }): Promise<Array<Media>> => {
  const { accessToken: token } = await getSession();

  const { data, error } = await $fetch<Array<MediaRaw>>("/media", {
    headers: {
      Authorization: `Bearer ${token}`,
      project,
    },
  });

  if (error) {
    logger.error({ message: "Error during media fetch.", body: { data, error } });
    throw new Error("Error during media fetch.");
  }

  return data.map((media: MediaRaw) => MediaEntity.fromRaw(media));
};

export const updateMedia = async ({
  token,
  project,
  id,
  input,
}: {
  token: string;
  project: string;
  id: number;
  input: UpdateMediaInput;
}): Promise<Media> => {
  const { data, error } = await $fetch<MediaRaw>(`/media/${id}`, {
    method: "PATCH",
    body: JSON.stringify({
      name: input.name,
      description: input.description,
    }),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      project,
    },
  });

  if (error) {
    throw new ActionError("An error occured, please try again later.", {
      input: {
        project,
        id,
        input,
      },
      error,
    });
  }

  return MediaEntity.fromRaw(data);
};

export const deleteMedia = async ({ project, id }: { project: string, id: number }): Promise<Record<string, unknown>> => {
  const { accessToken: token } = await getSession();

  const response = await fetch(getApiUrl(`/media/${id}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        project,
      },
    });
  const body = await response.json();
  
  if (!response.ok) {
    throw new ActionError("An error occured, please try again later.", {
      input: { project, id },
      output: body,
      status: response.status,
    });
  }

  return body;
};
