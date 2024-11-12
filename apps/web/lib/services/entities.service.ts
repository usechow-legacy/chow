"use server";

import { Entity, EntityEntity, EntityRaw } from "../entities/entity.entity";
import { logger } from "../logger";
import { ActionError } from "../safe-action";
import { getSession } from "../session";
import EntityTypes from "../types/entity-types";
import { getApiUrl } from "../utils";

export const getEntities = async ({
  type,
  project,
}: {
  type: "models" | "pages";
  project: string;
}): Promise<Array<Entity>> => {
  const { accessToken: token } = await getSession();

  const response = await fetch(getApiUrl(`/${project}/entities/${type}`), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-cache",
    next: {
      tags: ["entities"],
    },
  });
  const body = await response.json();

  if (!response.ok) {
    logger.error({ message: "Error during entities fetch.", body });
    throw new Error("Error during entities fetch.");
  }

  return body.map((entity: EntityRaw) => EntityEntity.fromRaw(entity));
};

export const getEntityByName = async ({
  type,
  project,
  entityName,
}: {
  type: EntityTypes;
  project: string;
  entityName: string;
}): Promise<Entity> => {
  const { accessToken: token } = await getSession();

  const response = await fetch(getApiUrl(`/${project}/entities/${type}/${entityName}`), {
    headers: {
      Authorization: `Bearer ${token}`,
      cache: "no-cache",
    },
  });
  const body = await response.json();

  if (!response.ok) {
    logger.error({ message: "Error during entity fetch.", body });
    throw new Error("Error during entity fetch.");
  }

  return EntityEntity.fromRaw(body);
};

export const createEntity = async ({
  token,
  project,
  type,
  entity,
}: {
  token: string;
  project: string;
  type: EntityTypes;
  entity: Pick<Entity, "logicalName" | "physicalName" | "description" | "section">;
}): Promise<Entity> => {
  const response = await fetch(getApiUrl(`/${project}/entities/${type}`), {
    method: "POST",
    body: JSON.stringify({
      logical_name: entity.logicalName,
      physical_name: entity.physicalName,
      description: entity.description,
      section: entity.section,
    }),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    cache: "no-cache",
  });
  const body = await response.json();

  if (response.status === 409) {
    throw new ActionError("An entity with this identifier already exists, try changing it.");
  }

  if (!response.ok) {
    throw new ActionError("An error occured while createing new model, please try again later.", {
      input: {
        project,
        type,
        entity,
      },
      body,
    });
  }

  return EntityEntity.fromRaw(body);
};

export const updateEntity = async ({
  token,
  project,
  type,
  entityPhysicalName,
  data,
}: {
  token: string;
  project: string;
  type: EntityTypes;
  entityPhysicalName: string;
  data: { logicalName?: string; description?: string };
}) => {
  const response = await fetch(getApiUrl(`/${project}/entities/${type}/${entityPhysicalName}`), {
    method: "PATCH",
    body: JSON.stringify({ logical_name: data.logicalName, description: data.description }),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    cache: "no-cache",
  });
  const body = await response.json();

  if (!response.ok) {
    throw new ActionError("An error occured while updating entity, please try again later.", {
      input: {
        token,
        project,
        type,
        entityPhysicalName,
        data,
      },
      body,
    });
  }

  return EntityEntity.fromRaw(body);
};
