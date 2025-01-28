import {EntityTypes, Section, SectionEntity, SectionRaw} from "@chow/shared";
import {logger} from "../logger";
import {getSession} from "../session";
import {getApiUrl} from "../utils";

export const getSections = async ({
                                    type,
                                    project,
                                  }: {
  type: EntityTypes;
  project: string;
}): Promise<Array<Section>> => {
  const {accessToken: token} = await getSession();

  const response = await fetch(getApiUrl(`/${project}/sections?entity_type=${type}`), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    next: {
      tags: ["sections"],
    },
  });
  const body = await response.json();

  if (!response.ok) {
    logger.error({message: "Error during sections fetch.", body});
    throw new Error("Error during sections fetch.");
  }

  return body.map((section: SectionRaw) => SectionEntity.fromRaw(section));
};

export const getSectionById = async ({project, id}: { project: string; id: number }): Promise<Section> => {
  const {accessToken: token} = await getSession();

  const response = await fetch(getApiUrl(`/${project}/sections/${id}`), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const body = await response.json();

  if (!response.ok) {
    logger.error({message: "Error during section fetch.", body});
    throw new Error("Error during section fetch.");
  }

  return SectionEntity.fromRaw(body);
};
