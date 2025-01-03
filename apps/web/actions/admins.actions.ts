import { Admin, AdminEntity } from "@/lib/entities/admin.entity";
import { logger } from "@/lib/logger";
import { getSession } from "@/lib/session";
import { ServiceResponse } from "@/lib/types/service-response.type";
import { getApiUrl, getErrorData } from "@/lib/utils";

export async function getCurrentAdmin(): Promise<ServiceResponse<Admin>> {
  try {
    const session = await getSession();

    const response = await fetch(getApiUrl(`/admins/${session.user.id}`), {
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    });
    const body = await response.json();

    if (!response.ok) {
      logger.error(
        { context: "admins.actions, getCurrentAdmin", data: { status: response.status, body } },
        "Failed to fetch current admin",
      );
      throw new Error("Failed to fetch current admin");
    }

    return { success: true, data: AdminEntity.fromJson(body) };
  } catch (error) {
    logger.error(
      { context: "admin.actions, getCurrentAdmin", error: getErrorData(error) },
      "Error fetching current admin",
    );
    return { success: false };
  }
}
