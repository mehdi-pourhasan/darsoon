import "server-only";

import { API_UNAVAILABLE_ERROR, HTTP_STATUS_UNAVAILABLE } from "../../constants/http";
import { apiBaseUrl } from "./api-base-url";
import { apiRequestInit, apiRequestUrl } from "./request-api-init";
import type { ApiBytesResult } from "../../models/api-bytes-result";
import type { ApiRequestInput } from "../../models/api-request-input";

export async function requestApiBytes(input: ApiRequestInput): Promise<ApiBytesResult> {
  try {
    const response = await fetch(apiRequestUrl(apiBaseUrl(), input), apiRequestInit(input));
    return {
      ok: true,
      status: response.status,
      body: await response.arrayBuffer(),
      contentType: response.headers.get("Content-Type"),
    };
  } catch {
    return {
      ok: false,
      status: HTTP_STATUS_UNAVAILABLE,
      error: API_UNAVAILABLE_ERROR,
    };
  }
}
