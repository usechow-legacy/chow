"use server";

import SectionEntity, { Section, SectionRaw } from "@/lib/entities/section.entity";
import { Errors } from "@/lib/enums/errors.enum";
import { logger } from "@/lib/logger";
import { ActionError, authActionClient } from "@/lib/safe-action";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl, getErrorData } from "@/lib/utils";
import { createSectionSchema } from "@/schemas/sections.schema";
import { revalidateTag } from "next/cache";
import * as v from "valibot";

export const getSections: (project: string) => Promise<ServiceResponse<Array<Section>>> = async (project) => {
  try {
    const session = await getSession();

    const response = await fetch(getApiUrl(`/${project}/sections`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
      next: { tags: ["sections", "models"] },
    });

    const body = await response.json();
    if (!response.ok) {
      logger.error(
        { context: "content.actions, getSections", data: { status: response.status, body } },
        "Failed to fetch sections",
      );
      throw new Error(body.message);
    }

    const data = (body as Array<SectionRaw>).map((section) => SectionEntity.fromJson(section));

    return {
      success: true,
      data,
    };
  } catch (error) {
    logger.error({ context: "content.actions, getSections", error: getErrorData(error) }, "Error fetching sections");
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const createSection = authActionClient
  .metadata({
    actionName: "createSection",
    message: "Create section",
  })
  .schema(createSectionSchema)
  .bindArgsSchemas<[project: v.StringSchema<string>, sectionFor: v.StringSchema<string>]>([
    v.string("Must provide a project physical name."),
    v.string("Must provide a section for property (model | page)."),
  ])
  .action(
    async ({
      parsedInput: { logicalName, physicalName },
      bindArgsParsedInputs: [project, sectionFor],
      ctx: { token },
    }) => {
      const response = await fetch(getApiUrl(`/${project}/sections`), {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ logical_name: logicalName, physical_name: physicalName, section_for: sectionFor }),
      });

      const body = await response.json();

      if (response.status === 409) {
        throw new ActionError("A section with this name already exists", body);
      }

      if (response.status !== 201) {
        throw new ActionError("Failed to create section", body);
      }

      revalidateTag("sections");
      return SectionEntity.fromJson(body as SectionRaw);
    },
  );

export const updateSection: (project: string, id: number, name: string) => Promise<MutationResponse<"root">> = async (
  project,
  id,
  name,
) => {
  try {
    const session = await getSession();

    const response = await fetch(getApiUrl(`/${project}/sections/${id}`), {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ logical_name: name }),
    });

    const body = await response.json();

    if (!response.ok) {
      logger.error(
        { context: "content.actions, updateSection", data: { status: response.status, body } },
        "Failed section update",
      );
      throw new Error("Failed to update section");
    }

    revalidateTag("sections");
    return { success: true };
  } catch (error) {
    logger.error({ context: "content.actions, updateSection", error: getErrorData(error) }, "Error updating section");
    return { success: false };
  }
};

export const deleteSection: (project: string, id: number) => Promise<MutationResponse<"root">> = async (
  project,
  id,
) => {
  try {
    const session = await getSession();

    const response = await fetch(getApiUrl(`/${project}/sections/${id}`), {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    const body = await response.json();

    if (!response.ok) {
      logger.error(
        { context: "content.actions, deleteSection", data: { status: response.status, body } },
        "Failed to delete section",
      );
      throw new Error("Failed to delete section");
    }

    revalidateTag("sections");
    return { success: true };
  } catch (error) {
    logger.error({ context: "content.actions, deleteSection", error: getErrorData(error) }, "Error deleting section");
    return { success: false };
  }
};
