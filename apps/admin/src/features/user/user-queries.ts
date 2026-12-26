import "server-only";

import { API_AUTH_ME_PATH } from "@/constants/api/auth-me-path";
import { HTTP_STATUS_UNAUTHORIZED } from "@/constants/http/status-unauthorized";
import { requestApiJson } from "@/lib/http/request-api-json";
import { readAdminSession } from "@/lib/session/admin-session";
import type { CurrentUserLoad } from "@/models/current-user-load";
import { CurrentUserLoadStatus } from "@/models/current-user-load-status";
import { currentUserSchema } from "@/models/user";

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
