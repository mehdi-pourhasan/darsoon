import type { SessionCookieOptions } from "../../models/session-cookie-options";

export const SESSION_COOKIE_OPTIONS: SessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  path: "/",
};
