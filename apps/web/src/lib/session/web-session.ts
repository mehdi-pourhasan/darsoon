import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import { SESSION_COOKIE_OPTIONS } from "@darsikhoon/frontend-shared/constants/cookies/session-cookie-options";
import { WEB_SESSION_COOKIE } from "@/constants/cookies/web-session-cookie";
import {
  decodeSession,
  encodeSession,
} from "@darsikhoon/frontend-shared/lib/session/encode-session";

export async function readWebSession() {
  const stored = (await cookies()).get(WEB_SESSION_COOKIE);
  if (stored === undefined) return null;
  return decodeSession(stored.value);
}

export function setWebSession(response: NextResponse, cookieHeader: string) {
  response.cookies.set(WEB_SESSION_COOKIE, encodeSession(cookieHeader), SESSION_COOKIE_OPTIONS);
}

export function clearWebSession(response: NextResponse) {
  response.cookies.set(WEB_SESSION_COOKIE, "", { ...SESSION_COOKIE_OPTIONS, maxAge: 0 });
}
