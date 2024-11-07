import { ActionError } from "../safe-action";
import EntityTypes from "../types/entity-types";
import { getApiUrl } from "../utils";

export const createContent = async ({
  token,
  project,
  entityType,
  entity,
  data,
}: {
  token: string;
  project: string;
  entityType: EntityTypes;
  entity: string;
  data: Record<string, unknown>;
}): Promise<Record<string, unknown>> => {
  const response = await fetch(getApiUrl(`/content/${entityType}/${entity}`), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      project,
    },
    body: JSON.stringify(data),
  });
  const body = await response.json();

  if (!response.ok) {
    throw new ActionError("An error occured while creating the item, please try again later.", {
      input: { project, entityType, entity, data },
      output: body,
      status: response.status,
    });
  }

  return data;
};
