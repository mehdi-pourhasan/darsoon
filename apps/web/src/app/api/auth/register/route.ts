import { NextResponse } from "next/server";
import {
  apiBaseUrl,
  encodeSession,
  readApiAuthCookieHeader,
  WEB_SESSION_COOKIE,
} from "@/lib/session";

export async function POST(request: Request) {
  const body = await request.text();
  try {
    const apiResponse = await fetch(`${apiBaseUrl()}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });
    const payload = await apiResponse.text();
    const response = new NextResponse(payload, {
      status: apiResponse.status,
      headers: { "Content-Type": "application/json" },
    });
    const cookie = readApiAuthCookieHeader(apiResponse.headers.getSetCookie());
    if (cookie) {
      response.cookies.set(WEB_SESSION_COOKIE, encodeSession(cookie), {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
      });
    }
    return response;
  } catch {
    return NextResponse.json({ error: "API unavailable" }, { status: 503 });
  }
}
