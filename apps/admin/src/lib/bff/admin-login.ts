import "server-only";

import { NextResponse } from "next/server";
import { API_AUTH_LOGIN_PATH } from "@darsikhoon/frontend-shared/constants/api/auth-login-path";
import { API_AUTH_LOGOUT_PATH } from "@darsikhoon/frontend-shared/constants/api/auth-logout-path";
import { API_AUTH_ME_PATH } from "@darsikhoon/frontend-shared/constants/api/auth-me-path";
import { ADMIN_ROLE_REQUIRED_ERROR } from "@/constants/http/admin-role-required-error";
import { HTTP_STATUS_BAD_GATEWAY } from "@darsikhoon/frontend-shared/constants/http/status-bad-gateway";
import { HTTP_STATUS_FORBIDDEN } from "@/constants/http/status-forbidden";
import { JSON_CONTENT_TYPE } from "@darsikhoon/frontend-shared/constants/http/json-content-type";
import { MISSING_AUTH_COOKIE_ERROR } from "@/constants/http/missing-auth-cookie-error";
import { ADMIN_ROLE } from "@/constants/roles/admin-role";
import { jsonError } from "@darsikhoon/frontend-shared/lib/bff/json-error";
import { requestApi } from "@darsikhoon/frontend-shared/lib/http/request-api";
import { requestApiJson } from "@darsikhoon/frontend-shared/lib/http/request-api-json";
import { apiAuthCookieHeader } from "@darsikhoon/frontend-shared/lib/session/api-auth-cookie";
import { setAdminSession } from "@/lib/session/admin-session";
import type { LoginInput } from "@darsikhoon/frontend-shared/models/login";
import { currentUserSchema } from "@darsikhoon/frontend-shared/models/user";

export async function loginAdmin(body: LoginInput) {
  const login = await requestApi({
    path: API_AUTH_LOGIN_PATH,
    method: "POST",
    body: JSON.stringify(body),
    cookie: null,
    contentType: null,
    search: null,
  });

  if (!login.ok) return jsonError(login.error, login.status);
  if (login.status < 200 || login.status >= 300) {
    return new NextResponse(login.body, {
      status: login.status,
      headers: {
        "Content-Type": login.contentType === null ? JSON_CONTENT_TYPE : login.contentType,
      },
    });
  }

  const cookie = apiAuthCookieHeader(login.setCookie);
  if (cookie === null) return jsonError(MISSING_AUTH_COOKIE_ERROR, HTTP_STATUS_BAD_GATEWAY);

  const me = await requestApiJson(
    {
      path: API_AUTH_ME_PATH,
      method: "GET",
      body: null,
      cookie,
      contentType: null,
      search: null,
    },
    currentUserSchema,
  );

  if (!me.ok) return jsonError(me.error, me.status);

  if (!me.data.roles.includes(ADMIN_ROLE)) {
    await requestApi({
      path: API_AUTH_LOGOUT_PATH,
      method: "POST",
      body: null,
      cookie,
      contentType: null,
      search: null,
    });
    return jsonError(ADMIN_ROLE_REQUIRED_ERROR, HTTP_STATUS_FORBIDDEN);
  }

  const response = NextResponse.json(me.data);
  setAdminSession(response, cookie);
  return response;
}
