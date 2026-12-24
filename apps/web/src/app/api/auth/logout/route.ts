import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { apiBaseUrl, decodeSession, WEB_SESSION_COOKIE } from "@/lib/session";

export async function POST() {
  const cookieStore = await cookies();
  const encoded = cookieStore.get(WEB_SESSION_COOKIE)?.value;
  const session = encoded ? decodeSession(encoded) : null;
  if (session) {
    try {
      await fetch(`${apiBaseUrl()}/api/auth/logout`, {
        method: "POST",
        headers: { cookie: session },
      });
    } catch {
      // Local logout still clears the BFF cookie when the API is down.
    }
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(WEB_SESSION_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  return response;
}
