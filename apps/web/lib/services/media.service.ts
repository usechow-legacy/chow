"use server";

import { Media, MediaEntity, MediaRaw, UpdateMediaInput } from "@chow/shared";
import { getApiUrl } from "../utils";
import { ActionError } from "../safe-action";
import { $fetch } from "../fetch";
import { getSession } from "../session";
import { logger } from "../logger";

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
  const response = await fetch(getApiUrl(`/media/${id}`), {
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
  const body = await response.json();

  if (!response.ok) {
    throw new ActionError("An error occured, please try again later.", {
      input: {
        project,
        id,
        input,
      },
      body,
    });
  }

  return MediaEntity.fromRaw(body);
};
