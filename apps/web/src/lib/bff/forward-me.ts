import "server-only";

import { API_AUTH_ME_PATH } from "@darsikhoon/frontend-shared/constants/api/auth-me-path";
import { HTTP_STATUS_UNAUTHORIZED } from "@darsikhoon/frontend-shared/constants/http/status-unauthorized";
import { UNAUTHORIZED_ERROR } from "@darsikhoon/frontend-shared/constants/http/unauthorized-error";
import { jsonError } from "@darsikhoon/frontend-shared/lib/bff/json-error";
import { textResponse } from "@darsikhoon/frontend-shared/lib/bff/text-response";
import { requestApi } from "@darsikhoon/frontend-shared/lib/http/request-api";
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
