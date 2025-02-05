import { Media, MediaEntity, UpdateMediaInput } from "@chow/shared";
import { getApiUrl } from "../utils";
import { ActionError } from "../safe-action";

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
