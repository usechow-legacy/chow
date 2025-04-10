import { Admin, AdminEntity } from "@chow/shared";
import { logger } from "../logger";
import { getSession } from "../session";
import { getApiUrl } from "../utils";
import { $fetch } from "../fetch";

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

export async function updatePassword(currentPassword: string, newPassword: string) {
  const session = await getSession();
  const { data, error } = await $fetch("/admins/password", {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${session.accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      current_password: currentPassword,
      new_password: newPassword,
    }),
  });

  return { data, error };
}
