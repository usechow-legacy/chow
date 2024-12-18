import { jwtDecode } from "jwt-decode";
import { cookies, type UnsafeUnwrappedCookies } from "next/headers";
import { NextResponse } from "next/server";
import { getApiUrl, getErrorData } from "./utils";
import { logger } from "./logger";

export type JWTPayload = {
  id: number;
  email: string;
  clientId: string;
  iat: number;
  exp: number;
};

export const decodeJWT = (token: string): JWTPayload => {
  try {
    const data = jwtDecode<JWTPayload>(token);
    const payload = { ...data, id: (data as any).sub };

    return payload;
  } catch (error) {
    logger.error({ context: "session.ts, decodeJWT", data: { token } }, "Invalid JWT token");
    throw new Error("Invalid JWT token");
  }
};

export const setSession = (accessToken: string, refreshToken: string) => {
  try {
    const payload = decodeJWT(refreshToken);

    (cookies() as unknown as UnsafeUnwrappedCookies).set(
      "session",
      JSON.stringify({ access_token: accessToken, refresh_token: refreshToken }),
      {
        expires: new Date(payload.exp * 1000),
        httpOnly: true,
      },
    );
  } catch (error) {
    logger.error({ context: "session.ts, setSession", error: getErrorData(error) }, "Failed to set session");
    throw new Error("Failed to set session");
  }
};

export const getSession = async (): Promise<{
  accessToken: string;
  user: JWTPayload;
}> => {
  try {
    const session = (await cookies()).get("session")?.value;

    if (!session) {
      throw new Error("No session found");
    }

    const parsedSession = JSON.parse(session);
    const payload = decodeJWT(parsedSession.access_token);

    if (!parsedSession.refresh_token || isExpired(parsedSession.refresh_token)) {
      const res = NextResponse.next();
      res.cookies.delete("session");
      throw new Error("Session expired");
    }

    return {
      accessToken: parsedSession.access_token,
      user: payload,
    };
  } catch (error) {
    logger.error({ context: "session.ts, getSession", error: getErrorData(error) }, "Error getting session");
    throw new Error("Error getting session");
  }
};

export const refreshTokens = async (refreshToken: string) => {
  const response = await fetch(getApiUrl("/auth/refresh"), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${refreshToken}`,
    },
  });
  const body = await response.json();

  if (!response.ok) {
    logger.error(
      {
        context: "session.ts, updateSession",
        data: { status: response.status, body },
      },
      "Failed to refresh session",
    );
    throw new Error("Failed to update session");
  }

  return body;
};

export const isExpired = (token: string): boolean => {
  const payload = decodeJWT(token);
  if (!payload) {
    return true;
  }
  return payload.exp * 1000 < Date.now();
};
