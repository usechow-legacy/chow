import { Admin, AdminEntity } from "@chow/shared";
import { logger } from "../logger";
import { getSession } from "../session";
import { getApiUrl } from "../utils";

export async function getCurrentAdmin(): Promise<Admin> {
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

  return AdminEntity.fromRaw(body);
}
