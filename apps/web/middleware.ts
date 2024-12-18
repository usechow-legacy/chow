import { NextResponse, type NextRequest } from "next/server";
import { decodeJWT, isExpired, refreshTokens } from "./lib/session";
import { cookies } from "next/headers";

export async function middleware(request: NextRequest) {
  try {
    const tokens = (await cookies()).get("session");
    let session = JSON.parse(tokens?.value || "");

    if (!session.access_token || isExpired(session.access_token)) {
      session = await refreshTokens(session.refresh_token);
    }

    if (!session && !request.nextUrl.pathname.startsWith("/auth")) {
      return Response.redirect(new URL("/auth/login", request.url));
    }

    if (session && request.nextUrl.pathname.startsWith("/auth")) {
      return Response.redirect(new URL("/", request.url));
    }

    const payload = decodeJWT(session.refresh_token);

    request.cookies.set({ name: "session", value: JSON.stringify(session) });
    const response = NextResponse.next({
      request,
    });

    response.cookies.set({
      name: "session",
      value: JSON.stringify(session),
      expires: new Date(payload.exp * 1000),
      httpOnly: true,
      path: "/",
      sameSite: "strict",
    });

    return response;
  } catch (error) {
    if (!request.nextUrl.pathname.startsWith("/auth")) {
      return Response.redirect(new URL("/auth/login", request.url));
    } else {
      return NextResponse.next();
    }
  }
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
