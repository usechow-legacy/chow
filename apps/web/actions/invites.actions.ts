"use server";

import { ActionError, authActionClient } from "@/lib/safe-action";
import { getApiUrl } from "@/lib/utils";
import { accpetInviteSchema, inviteAdminSchema } from "@/schemas/invites.schemas";
import * as v from "valibot";

export const inviteAdmin = authActionClient
  .metadata({ actionName: "inviteAdmin", message: "Invite admin" })
  .schema(inviteAdminSchema)
  .bindArgsSchemas<[project: v.StringSchema<string>]>([v.string("Must provide a project physical name.")])
  .action(async ({ parsedInput, bindArgsParsedInputs: [project], ctx }) => {
    const response = await fetch(getApiUrl(`/projects/${project}/invite`), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ctx.token}`,
      },
      body: JSON.stringify({ receiver_email: parsedInput.email }),
    });

    if (!response.ok) {
      throw new ActionError("Failed to invite admin", {
        success: false,
        request: { body: parsedInput },
        response: { status: response.status },
      });
    }

    return { success: true, response: { status: response.status } };
  });

export const acceptInvite = authActionClient
  .metadata({ actionName: "acceptInvite", message: "Accpet invite" })
  .schema(accpetInviteSchema)
  .action(async ({ parsedInput, ctx }) => {
    const response = await fetch(getApiUrl("/projects/accept-invite"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ctx.token}`,
      },
      body: JSON.stringify({ token: parsedInput.token }),
    });
    const body = await response.json();

    if (!response.ok) {
      throw new ActionError("Failed to accept invite", {
        success: false,
        request: { body: parsedInput },
        response: { status: response.status, body },
      });
    }

    return { sucess: true, project: body.physical_name };
  });
