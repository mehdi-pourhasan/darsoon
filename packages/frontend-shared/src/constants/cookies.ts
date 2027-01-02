import type { SessionCookieOptions } from "../models/session-cookie-options";

export const API_AUTH_COOKIE = "darsikhoon.auth";

export const SESSION_COOKIE_OPTIONS: SessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  path: "/",
};
