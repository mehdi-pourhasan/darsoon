import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  apiBaseUrl,
  encodeSession,
  readApiAuthCookieHeader,
} from "@/lib/session";

type CurrentUser = { roles?: string[] };

export async function POST(request: Request) {
  const body = await request.text();
  try {
    const apiResponse = await fetch(`${apiBaseUrl()}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });
    const payload = await apiResponse.text();
    if (!apiResponse.ok) {
      return new NextResponse(payload, {
        status: apiResponse.status,
        headers: { "Content-Type": "application/json" },
      });
    }

    const cookie = readApiAuthCookieHeader(apiResponse.headers.getSetCookie());
    if (!cookie) {
      return NextResponse.json({ error: "Missing auth cookie" }, { status: 502 });
    }

    const me = await fetch(`${apiBaseUrl()}/api/auth/me`, {
      headers: { cookie },
      cache: "no-store",
    });
    const user = (await me.json()) as CurrentUser;
    if (!user.roles?.includes("Admin")) {
      await fetch(`${apiBaseUrl()}/api/auth/logout`, {
        method: "POST",
        headers: { cookie },
      });
      return NextResponse.json({ error: "Admin role required" }, { status: 403 });
    }

    const response = NextResponse.json(user);
    response.cookies.set(ADMIN_SESSION_COOKIE, encodeSession(cookie), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
    });
    return response;
  } catch {
    return NextResponse.json({ error: "API unavailable" }, { status: 503 });
  }
}
