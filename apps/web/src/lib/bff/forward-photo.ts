import "server-only";

import { NextResponse } from "next/server";
import { API_ACCOUNT_PHOTO_PATH } from "@/constants/api";
import {
  HTTP_STATUS_UNAUTHORIZED,
  UNAUTHORIZED_ERROR,
} from "@darsikhoon/frontend-shared/constants/http";
import { jsonError } from "@darsikhoon/frontend-shared/lib/bff/json-error";
import { requestApiBytes } from "@darsikhoon/frontend-shared/lib/http/request-api-bytes";
import { readWebSession } from "@/lib/session/web-session";

export async function forwardPhoto() {
  const session = await readWebSession();
  if (session === null) return jsonError(UNAUTHORIZED_ERROR, HTTP_STATUS_UNAUTHORIZED);

  const result = await requestApiBytes({
    path: API_ACCOUNT_PHOTO_PATH,
    method: "GET",
    body: null,
    cookie: session,
    contentType: null,
    search: null,
  });

  if (!result.ok) return jsonError(result.error, result.status);
  if (result.status < 200 || result.status >= 300) {
    return new NextResponse(null, { status: result.status });
  }

  return new NextResponse(result.body, {
    status: result.status,
    headers: {
      "Content-Type": result.contentType === null ? "application/octet-stream" : result.contentType,
    },
  });
}
