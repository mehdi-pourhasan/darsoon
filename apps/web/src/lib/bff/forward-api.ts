import "server-only";

import {
  HTTP_STATUS_UNAUTHORIZED,
  UNAUTHORIZED_ERROR,
} from "@darsikhoon/frontend-shared/constants/http";
import { jsonError } from "@darsikhoon/frontend-shared/lib/bff/json-error";
import { textResponse } from "@darsikhoon/frontend-shared/lib/bff/text-response";
import { requestApi } from "@darsikhoon/frontend-shared/lib/http/request-api";
import { readWebSession } from "@/lib/session/web-session";
import type { BffForwardInput } from "@/models/bff-forward-input";

export async function forwardApi(input: BffForwardInput) {
  const session = await readWebSession();
  if (input.requireSession && session === null) {
    return jsonError(UNAUTHORIZED_ERROR, HTTP_STATUS_UNAUTHORIZED);
  }

  const result = await requestApi({
    path: input.path,
    method: input.method,
    body: input.body,
    cookie: session,
    contentType: null,
    search: input.search,
  });

  if (!result.ok) return jsonError(result.error, result.status);
  return textResponse(result);
}
