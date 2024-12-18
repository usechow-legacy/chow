"use server";

import PlanEntity, { Plan, PlanRaw } from "@/lib/entities/plan.entity";
import ProjectEntity, { Project, ProjectRaw } from "@/lib/entities/project.entity";
import { Errors } from "@/lib/enums/errors.enum";
import { logger } from "@/lib/logger";
import { getSession } from "@/lib/session";
import { MutationResponse } from "@/lib/types/mutation-response.type";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl, getErrorData } from "@/lib/utils";
import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";

export const getProject: (project: string) => Promise<ServiceResponse<Project>> = async (project) => {
  try {
    const session = await getSession();

    const response = await fetch(getApiUrl(`/projects/${project}`), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
      next: { tags: ["project"] },
    });

    const body = (await response.json()) as ProjectRaw;

    return {
      success: true,
      data: ProjectEntity.fromJson(body),
    };
  } catch (error) {
    logger.error(
      { context: "projects.actions, getProject", data: { project }, error: getErrorData(error) },
      "Failed to fetch project",
    );
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const getProjects: () => Promise<ServiceResponse<Array<Project>>> = async () => {
  try {
    const session = await getSession();

    const response = await fetch(getApiUrl("/projects"), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
      cache: "no-store",
      next: { tags: ["projects"] },
    });

    const body = await response.json();

    return {
      success: true,
      data: (body as Array<ProjectRaw>).map(ProjectEntity.fromJson),
    };
  } catch (error) {
    logger.error({ context: "projects.actions, getProjects", error: getErrorData(error) }, "Failed to fetch projects");
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const getPlans: () => Promise<ServiceResponse<Array<Plan>>> = async () => {
  try {
    const session = await getSession();

    const response = await fetch(getApiUrl("/payments/plans"), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });

    const body = (await response.json()) as Array<PlanRaw>;

    return {
      success: true,
      data: body.map(PlanEntity.fromJson),
    };
  } catch (error) {
    logger.error({ context: "projects.actions, getPlans", error: getErrorData(error) }, "Failed to fetch plans");
    return { success: false, message: Errors.SERVER_ERROR };
  }
};

export const addProject: (data: FormData) => Promise<MutationResponse<"root" | "identifier" | "name">> = async (
  data: FormData,
) => {
  const physicalName = data.get("identifier") as string;
  const logicalName = data.get("name") as string;
  const logo = data.get("logo") as File;
  const product = (data.get("product") as string) || "free";

  try {
    const session = await getSession();

    const response = await fetch(getApiUrl("/projects"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
      },
      body: JSON.stringify({
        physical_name: physicalName,
        logical_name: logicalName,
        file_name: logo && logo.name,
        product: product,
      }),
    });

    const body = (await response.json()) as { logo_url: string };

    if (response.status === 409) {
      return {
        success: false,
        errors: [
          {
            field: "identifier",
            message: "This identifier is already in use.",
          },
        ],
      };
    }

    if (!response.ok) {
      logger.error(
        { context: "projects.actions, addProject", data: { user: session.user.id, status: response.status, body } },
        "Failed to add project",
      );
      throw new Error("Failed to create project");
    }

    if (logo) {
      const upload = await fetch(body.logo_url, {
        method: "PUT",
        body: logo,
      });

      // TODO: delete project if logo upload fails
      if (!upload.ok) {
        logger.error(
          {
            context: "projects.actions, addProject",
            data: { user: session.user.id, status: upload.status },
          },
          "Failed to upload project logo",
        );

        throw new Error("Failed to upload logo");
      }
    }
  } catch (error) {
    logger.error({ context: "projects.actions, addProject", error: getErrorData(error) }, "Failed to add project");

    return {
      success: false,
      errors: [{ field: "root", message: "An error has occurred, try again later." }],
    };
  }

  revalidateTag("projects");
  redirect(`/${physicalName}/models`);
};

export const updateProject: (project: string, logicalName: string) => Promise<MutationResponse<"root">> = async (
  project,
  logicalName,
) => {
  try {
    const session = await getSession();

    const response = await fetch(getApiUrl(`/projects/${project}`), {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
      },
      body: JSON.stringify({ logical_name: logicalName }),
    });
    const body = await response.json();

    if (!response.ok) {
      logger.error(
        { context: "projects.actions, updateProject", data: { user: session.user.id, status: response.status, body } },
        "Failed to update project",
      );
      throw new Error("Failed to update project");
    }

    return { success: true };
  } catch (error) {
    logger.error(
      { context: "projects.actions, updateProject", error: getErrorData(error) },
      "Failed to update project",
    );
    return {
      success: false,
      errors: [{ field: "root", message: "An error has occurred, try again later." }],
    };
  }
};

export const removeAdmin: (project: string, adminId: number) => Promise<MutationResponse<"root">> = async (
  project,
  adminId,
) => {
  try {
    const session = await getSession();

    const response = await fetch(getApiUrl(`/projects/${project}/admins/${adminId}`), {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
      },
      body: null,
    });

    const body = await response.json();

    if (!response.ok) {
      logger.error(
        { context: "projects.actions, removeAdmin", data: { user: session.user.id, status: response.status, body } },
        "Failed to remove admin",
      );
      throw new Error("Failed to remove admin");
    }

    return { success: true };
  } catch (error) {
    logger.error({ context: "projects.actions, updateProject", error: getErrorData(error) }, "Failed to remo project");
    return {
      success: false,
      errors: [{ field: "root", message: "An error has occurred, try again later." }],
    };
  }
};
