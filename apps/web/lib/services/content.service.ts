import { EntityEntity } from "../entities/entity.entity";
import { ActionError } from "../safe-action";
import { getSession } from "../session";
import EntityTypes from "../types/entity-types";
import { getApiUrl } from "../utils";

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

  const response = await fetch(getApiUrl(`/content/${entityType}/${entity}/${id}`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${session.accessToken}`,
      project,
    },
  });
  const body = await response.json();

  if (!response.ok) {
    throw new ActionError("An error occured while reading content, please try again later.", {
      input: { project, entityType, entity, id },
      output: body,
      status: response.status,
    });
  }

  return body;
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
    throw new ActionError("An error occured while reading content, please try again later.", {
      input: { project, entityType, entity },
      output: body,
      status: response.status,
    });
  }

  return { items: body.data, pagination: body.pagination };
};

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

  return body;
};

export const updateContent = async ({
  token,
  project,
  type,
  entity,
  id,
  data,
}: {
  token: string;
  project: string;
  type: EntityTypes;
  entity: string;
  id: number;
  data: Record<string, unknown>;
}): Promise<Record<string, unknown>> => {
  const response = await fetch(getApiUrl(`/content/${type}/${entity}/${id}`), {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      project,
    },
    body: JSON.stringify(data),
  });
  const body = await response.json();

  if (!response.ok) {
    throw (
      (new ActionError("An error occured while updating item, please try again later."),
      {
        input: { project, type, entity, id, data },
        output: body,
        status: response.status,
      })
    );
  }

  return body;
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
    throw new ActionError("An error occured while deleting item, please try again later.", {
      input: { project, type, entity, id },
      output: body,
      status: response.status,
    });
  }

  return body;
};
