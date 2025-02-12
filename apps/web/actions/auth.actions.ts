"use server";

import { logger } from "@/lib/logger";
import { actionClient, ActionError } from "@/lib/safe-action";
import { setSession } from "@/lib/session";
import { getApiUrl } from "@/lib/utils";
import {
  forgotPasswordSchema,
  resetPasswordSchema,
  sendVerificationEmailSchema,
  signupSchema,
  verifyEmailSchema,
} from "@/schemas/auth.schemas";
import { loginSchema } from "@chow/shared";
import { returnValidationErrors } from "next-safe-action";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import * as v from "valibot";
import { $fetch } from "@/lib/fetch";
import messages from "../lib/constants/messages";

export const login = actionClient
  .metadata({ actionName: "login", message: "Log in" })
  .schema(loginSchema)
  .action(async ({ parsedInput }) => {
    const { data, error } = await $fetch<{ access_token: string; refresh_token: string }>("/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: parsedInput.email, password: parsedInput.password }),
    });

    if (error) {
      switch (error.message) {
        case "ACCOUNT_NOT_VERIFIED": {
          sendVerificationEmail({ email: parsedInput.email });
          throw new ActionError(messages.auth.errors.notVerified);
        }

        case "WRONG_CREDENTIALS": {
          throw new ActionError(messages.auth.errors.wrongCredentials);
        }

        default: {
          throw new ActionError(messages.core.errors.generic);
        }
      }
    }

    await setSession(data.access_token, data.refresh_token);
    return true;
  });

export const signup = actionClient
  .metadata({ actionName: "signup", message: "Sign up" })
  .schema(signupSchema)
  .action(async ({ parsedInput }) => {
    const { error } = await $fetch("/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        code: parsedInput.code,
        email: parsedInput.email,
        password: parsedInput.password,
        firstname: parsedInput.firstname,
        lastname: parsedInput.lastname,
      }),
    });

    if (error) {
      switch (error.status) {
        case 404: {
          throw returnValidationErrors(signupSchema, {
            code: {
              _errors: ["Invalid or expired verification code."],
            },
          });
        }
        case 409: {
          throw returnValidationErrors(signupSchema, {
            email: {
              _errors: ["Email already exists."],
            },
          });
        }
        default: {
          throw new ActionError(messages.core.errors.generic);
        }
      }
    }

    return true;
  });

export async function logout(): Promise<void> {
  logger.info({ context: "auth.actions, logout" }, "Logging out");
  (await cookies()).delete("session");
  redirect("/auth/login");
}

export const verifyEmail = actionClient
  .metadata({ actionName: "verifyEmail", message: "Verifying email" })
  .schema(verifyEmailSchema)
  .action(async ({ parsedInput: { email, code } }) => {
    const response = await fetch(getApiUrl("/auth/verify-email"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, code }),
    });
    const body = await response.json();

    if (!response.ok) {
      throw new ActionError("Failed to verify email", { status: response.status, body });
    }

    setSession(body.access_token, body.refresh_token);
  });

export const sendVerificationEmail = actionClient
  .metadata({ actionName: "sendVerificationEmail", message: "Sending verification email" })
  .schema(sendVerificationEmailSchema)
  .action(async ({ parsedInput: { email } }) => {
    const response = await fetch(getApiUrl("/auth/send-verify-email"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      const body = await response.json();
      throw new ActionError("Failed to send verification email", { status: response.status, body });
    }
  });

export const forgotPassword = actionClient
  .metadata({ actionName: "forgotPassword", message: "Forgot Password" })
  .schema(forgotPasswordSchema)
  .action(async ({ parsedInput: { email } }) => {
    const response = await fetch(getApiUrl("/auth/forgot-password"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    if (response.status !== 204) {
      const body = await response.json();
      throw new ActionError("Failed to send password reset email.", { status: response.status, body });
    }
  });

export const resetPassword = actionClient
  .metadata({ actionName: "resetPassword", message: "Reset Password" })
  .schema(resetPasswordSchema)
  .bindArgsSchemas<[code: v.StringSchema<string>]>([v.string("Must provide a code.")])
  .action(async ({ parsedInput: { password, passwordConfirmation }, bindArgsParsedInputs: [code] }) => {
    const response = await fetch(getApiUrl("/auth/reset-password"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ code, password, passwordConfirmation }),
    });

    if (response.status !== 204) {
      const body = await response.json();
      throw new ActionError("Failed to send password reset email.", { status: response.status, body });
    }
  });
