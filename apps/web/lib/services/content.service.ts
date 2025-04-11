"use server";

import { EntityEntity, EntityTypes } from "@chow/shared";
import { $fetch } from "../fetch";
import { ActionError } from "../safe-action";
import { getSession } from "../session";
import { getApiUrl } from "../utils";
import { logger } from "../logger";

export const readContentById = async ({
  project,
  entityType,
  entity,
  id,
}: {
  project: string;
  entityType: EntityEntity;
  entity: string;
  id: number;
}): Promise<{ id: number } & Record<string, unknown>> => {
  const session = await getSession();

  const { data, error } = await $fetch<{ id: number } & Record<string, unknown>>(
    `/content/${entityType}/${entity}/${id}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
    },
  );

  if (error) {
    throw new ActionError("An error occured, please try again later.", {
      input: { project, entityType, entity, id },
      error,
    });
  }

  return data;
};

export const readContent = async ({
  project,
  entityType,
  entity,
  pagination = { page: 0, limit: 20 },
}: {
  project: string;
  entityType: EntityEntity;
  entity: string;
  pagination?: { page: string | number; limit: string | number };
}): Promise<{
  items: Array<{ id: number } & Record<string, unknown>>;
  pagination: {
    page: number;
    limit: number;
    has_more: boolean;
    total: number;
    prev: string | null;
    next: string | null;
  };
}> => {
  const session = await getSession();

  const response = await fetch(
    getApiUrl(`/content/${entityType}/${entity}?page=${pagination.page}&limit=${pagination.limit}`),
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        project,
      },
    },
  );
  const body = await response.json();

  if (!response.ok) {
    throw new ActionError("An error occured, please try again later.", {
      input: { project, entityType, entity },
      output: body,
      status: response.status,
    });
  }

  return { items: body.data, pagination: body.pagination };
};

export async function readRelationContent({
  project,
  entity,
  field,
  displayField,
  query,
}: {
  project: string;
  entity: string;
  field: string;
  displayField: string;
  query: string;
}) {
  try {
    const session = await getSession();
    const { data, error } = await $fetch<{ data: Array<{ value: number; label: string }> }>(
      `/content/models/${entity}/relation/${field}?${displayField}[co]=${query}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${session.accessToken}`,
          project,
        },
        cache: "no-store",
      },
    );

    if (error) {
      logger.error({ context: "content.actions, getRelationContent", data, error }, "Failed to fetch relation content");
      throw new Error("Failed to fetch relation content");
    }

    return data.data;
  } catch (error) {
    logger.error({ context: "content.actions, getRelationContent", error }, "Error fetching relation content");
    return [];
  }
}

export const createContent = async ({
  token,
  project,
  entityType,
  entity,
  input,
}: {
  token: string;
  project: string;
  entityType: EntityTypes;
  entity: string;
  input: Record<string, unknown>;
}): Promise<{ id: number } & Record<string, unknown>> => {
  const { data, error } = await $fetch<{ id: number } & Record<string, unknown>>(`/content/${entityType}/${entity}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      project,
    },
    body: JSON.stringify(input),
  });

  if (error) {
    throw new ActionError("An error occured, please try again later.", {
      input: { project, entityType, entity, data },
      error,
    });
  }

  return data;
};

export const updateContent = async ({
  token,
  project,
  type,
  entity,
  id,
  input,
}: {
  token: string;
  project: string;
  type: EntityTypes;
  entity: string;
  id: number;
  input: Record<string, unknown>;
}): Promise<Record<string, unknown>> => {
  const { data, error } = await $fetch<Record<string, unknown>>(`/content/${type}/${entity}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      project,
    },
    body: JSON.stringify(input),
  });

  if (error) {
    throw (
      (new ActionError("An error occured, please try again later."),
      {
        input: { project, type, entity, id, data },
        error,
      })
    );
  }

  return data;
};

export const deleteContent = async ({
  token,
  project,
  type,
  entity,
  id,
}: {
  token: string;
  project: string;
  type: EntityTypes;
  entity: string;
  id: number;
}): Promise<Record<string, unknown>> => {
  const response = await fetch(getApiUrl(`/content/${type}/${entity}/${id}`), {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
      project,
    },
  });
  const body = await response.json();

  if (!response.ok) {
    throw new ActionError("An error occured, please try again later.", {
      input: { project, type, entity, id },
      output: body,
      status: response.status,
    });
  }

  return body;
};
