import { API_AUTH_COOKIE } from "../../constants/cookies/api-auth-cookie";

export function apiAuthCookieHeader(setCookieHeaders: string[]) {
  const pairs = setCookieHeaders
    .map((header) => {
      const pair = header.split(";")[0];
      return pair === undefined ? "" : pair;
    })
    .filter((pair) => {
      const name = pair.split("=")[0];
      if (name === undefined) return false;
      return name === API_AUTH_COOKIE || name.startsWith(`${API_AUTH_COOKIE}C`);
    });

  return pairs.length > 0 ? pairs.join("; ") : null;
}
