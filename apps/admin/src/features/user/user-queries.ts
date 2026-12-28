import "server-only";

import { API_AUTH_ME_PATH } from "@darsikhoon/frontend-shared/constants/api/auth-me-path";
import { HTTP_STATUS_UNAUTHORIZED } from "@darsikhoon/frontend-shared/constants/http/status-unauthorized";
import { requestApiJson } from "@darsikhoon/frontend-shared/lib/http/request-api-json";
import { readAdminSession } from "@/lib/session/admin-session";
import type { CurrentUserLoad } from "@darsikhoon/frontend-shared/models/current-user-load";
import { CurrentUserLoadStatus } from "@darsikhoon/frontend-shared/models/current-user-load-status";
import { currentUserSchema } from "@darsikhoon/frontend-shared/models/user";

export async function loadCurrentUser(): Promise<CurrentUserLoad> {
  const session = await readAdminSession();
  if (session === null) return { status: CurrentUserLoadStatus.Anonymous };

  const result = await requestApiJson(
    {
      path: API_AUTH_ME_PATH,
      method: "GET",
      body: null,
      cookie: session,
      contentType: null,
      search: null,
    },
    currentUserSchema,
  );

  if (!result.ok) {
    return result.status === HTTP_STATUS_UNAUTHORIZED
      ? { status: CurrentUserLoadStatus.Anonymous }
      : { status: CurrentUserLoadStatus.Unavailable };
  }

  return { status: CurrentUserLoadStatus.Ready, user: result.data };
}
