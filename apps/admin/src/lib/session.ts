export const API_AUTH_COOKIE = "darsikhoon.auth";
export const ADMIN_SESSION_COOKIE = "darsikhoon.admin.session";

export function apiBaseUrl() {
  return process.env.API_INTERNAL_URL ?? "http://localhost:5001";
}

export function readApiAuthCookieHeader(setCookieHeaders: string[]) {
  const parts: string[] = [];
  for (const header of setCookieHeaders) {
    const pair = header.split(";")[0]?.trim();
    if (!pair || !pair.includes("=")) continue;
    const name = pair.slice(0, pair.indexOf("=")).trim();
    if (name === API_AUTH_COOKIE || name.startsWith(`${API_AUTH_COOKIE}C`)) {
      parts.push(pair);
    }
  }
  return parts.length > 0 ? parts.join("; ") : null;
}

export function encodeSession(cookieHeader: string) {
  return Buffer.from(cookieHeader, "utf8").toString("base64url");
}

export function decodeSession(value: string) {
  return Buffer.from(value, "base64url").toString("utf8");
}
