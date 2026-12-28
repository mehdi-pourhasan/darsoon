import "server-only";

import { API_AUTH_LOGIN_PATH } from "@darsikhoon/frontend-shared/constants/api/auth-login-path";
import { API_AUTH_REGISTER_PATH } from "@/constants/api/auth-register-path";
import { jsonError } from "@darsikhoon/frontend-shared/lib/bff/json-error";
import { textResponse } from "@darsikhoon/frontend-shared/lib/bff/text-response";
import { requestApi } from "@darsikhoon/frontend-shared/lib/http/request-api";
import { apiAuthCookieHeader } from "@darsikhoon/frontend-shared/lib/session/api-auth-cookie";
import { setWebSession } from "@/lib/session/web-session";
import type { AuthForwardInput } from "@/models/auth-forward-input";

export async function forwardAuth(input: AuthForwardInput) {
  const path = input.action === "login" ? API_AUTH_LOGIN_PATH : API_AUTH_REGISTER_PATH;
  const result = await requestApi({
    path,
    method: "POST",
    body: JSON.stringify(input.body),
    cookie: null,
    contentType: null,
    search: null,
  });

  if (!result.ok) return jsonError(result.error, result.status);

  const response = textResponse(result);
  const cookie = apiAuthCookieHeader(result.setCookie);
  if (cookie !== null) setWebSession(response, cookie);
  return response;
}
