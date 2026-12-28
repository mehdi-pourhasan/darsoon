import "server-only";

import { API_UNAVAILABLE_ERROR } from "../../constants/http/api-unavailable-error";
import { HTTP_STATUS_UNAVAILABLE } from "../../constants/http/status-unavailable";
import { JSON_CONTENT_TYPE } from "../../constants/http/json-content-type";
import { apiBaseUrl } from "./api-base-url";
import type { ApiRequestInput } from "../../models/api-request-input";
import type { ApiTextResult } from "../../models/api-text-result";

export async function requestApi(input: ApiRequestInput): Promise<ApiTextResult> {
  const search = input.search === null ? "" : input.search;
  const headers = new Headers();
  headers.set("Content-Type", input.contentType === null ? JSON_CONTENT_TYPE : input.contentType);
  if (input.cookie !== null) headers.set("cookie", input.cookie);

  try {
    const response = await fetch(`${apiBaseUrl()}${input.path}${search}`, {
      method: input.method,
      headers,
      body: input.body === null ? undefined : input.body,
      cache: "no-store",
    });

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
