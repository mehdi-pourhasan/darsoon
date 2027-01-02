import "server-only";

import { API_UNAVAILABLE_ERROR, HTTP_STATUS_UNAVAILABLE } from "../../constants/http";
import { apiBaseUrl } from "./api-base-url";
import { apiRequestInit, apiRequestUrl } from "./request-api-init";
import type { ApiRequestInput } from "../../models/api-request-input";
import type { ApiTextResult } from "../../models/api-text-result";

export async function requestApi(input: ApiRequestInput): Promise<ApiTextResult> {
  try {
    const response = await fetch(apiRequestUrl(apiBaseUrl(), input), apiRequestInit(input));
    return {
      ok: true,
      status: response.status,
      body: await response.text(),
      contentType: response.headers.get("Content-Type"),
      setCookie: response.headers.getSetCookie(),
    };
  } catch {
    return {
      ok: false,
      status: HTTP_STATUS_UNAVAILABLE,
      error: API_UNAVAILABLE_ERROR,
    };
  }
}
