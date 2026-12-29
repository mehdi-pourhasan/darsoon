import "server-only";

import { API_ADMIN_PREFIX } from "@/constants/api/admin-prefix";
import { HTTP_STATUS_UNAUTHORIZED } from "@darsikhoon/frontend-shared/constants/http/status-unauthorized";
import { METHODS_WITHOUT_BODY } from "@/constants/http/methods-without-body";
import { UNAUTHORIZED_ERROR } from "@darsikhoon/frontend-shared/constants/http/unauthorized-error";
import { jsonError } from "@darsikhoon/frontend-shared/lib/bff/json-error";
import { textResponse } from "@darsikhoon/frontend-shared/lib/bff/text-response";
import { requestApi } from "@darsikhoon/frontend-shared/lib/http/request-api";
import { readAdminSession } from "@/lib/session/admin-session";
import type { AdminRouteContext } from "@/models/admin-route-context";

export async function proxyAdminRoute(request: Request, context: AdminRouteContext) {
  const session = await readAdminSession();
  if (session === null) return jsonError(UNAUTHORIZED_ERROR, HTTP_STATUS_UNAUTHORIZED);

  const { path } = await context.params;
  const url = new URL(request.url);
  const result = await requestApi({
    path: `${API_ADMIN_PREFIX}/${path.join("/")}`,
    method: request.method,
    search: url.search,
    cookie: session,
    contentType: request.headers.get("Content-Type"),
    body: METHODS_WITHOUT_BODY.has(request.method) ? null : await request.text(),
  });

  if (!result.ok) return jsonError(result.error, result.status);
  return textResponse(result);
}
