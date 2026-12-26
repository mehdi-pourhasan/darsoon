import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE } from "@/constants/cookies/admin-session-cookie";
import { SESSION_COOKIE_OPTIONS } from "@/constants/cookies/session-cookie-options";
import { decodeSession, encodeSession } from "@/lib/session/encode-session";

export async function readAdminSession() {
  const stored = (await cookies()).get(ADMIN_SESSION_COOKIE);
  if (stored === undefined) return null;
  return decodeSession(stored.value);
}

export function setAdminSession(response: NextResponse, cookieHeader: string) {
  response.cookies.set(ADMIN_SESSION_COOKIE, encodeSession(cookieHeader), SESSION_COOKIE_OPTIONS);
}

export function clearAdminSession(response: NextResponse) {
  response.cookies.set(ADMIN_SESSION_COOKIE, "", { ...SESSION_COOKIE_OPTIONS, maxAge: 0 });
}
