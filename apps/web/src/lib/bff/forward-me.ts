import "server-only";

import { API_AUTH_ME_PATH } from "@/constants/api/auth-me-path";
import { HTTP_STATUS_UNAUTHORIZED } from "@/constants/http/status-unauthorized";
import { UNAUTHORIZED_ERROR } from "@/constants/http/unauthorized-error";
import { jsonError } from "@/lib/bff/json-error";
import { textResponse } from "@/lib/bff/text-response";
import { requestApi } from "@/lib/http/request-api";
import { readWebSession } from "@/lib/session/web-session";

export async function forwardMe() {
  const session = await readWebSession();
  if (session === null) return jsonError(UNAUTHORIZED_ERROR, HTTP_STATUS_UNAUTHORIZED);

  const result = await requestApi({
    path: API_AUTH_ME_PATH,
    method: "GET",
    body: null,
    cookie: session,
    contentType: null,
    search: null,
  });

  if (!result.ok) return jsonError(result.error, result.status);
  return textResponse(result);
}
