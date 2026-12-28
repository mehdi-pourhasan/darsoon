import "server-only";

import { NextResponse } from "next/server";
import { API_AUTH_LOGOUT_PATH } from "@darsikhoon/frontend-shared/constants/api/auth-logout-path";
import { requestApi } from "@darsikhoon/frontend-shared/lib/http/request-api";
import { clearWebSession, readWebSession } from "@/lib/session/web-session";

export async function logoutWebSession() {
  const session = await readWebSession();
  if (session !== null) {
    await requestApi({
      path: API_AUTH_LOGOUT_PATH,
      method: "POST",
      body: null,
      cookie: session,
      contentType: null,
      search: null,
    });
  }

  const response = NextResponse.json({ ok: true });
  clearWebSession(response);
  return response;
}
