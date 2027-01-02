import "server-only";

import {
  API_UNAVAILABLE_ERROR,
  HTTP_STATUS_BAD_GATEWAY,
  INVALID_API_PAYLOAD_ERROR,
} from "../../constants/http";
import { requestApi } from "./request-api";
import { parseJsonText } from "../../utils/parse-json-text";
import { readApiError } from "../../utils/read-api-error";
import type { ApiJsonResult } from "../../models/api-json-result";
import type { ApiRequestInput } from "../../models/api-request-input";
import type { PayloadMapper } from "../../models/payload-mapper";

export async function requestApiJson<T>(
  input: ApiRequestInput,
  mapPayload: PayloadMapper<T>,
): Promise<ApiJsonResult<T>> {
  const result = await requestApi(input);
  if (!result.ok) return result;

  const payload = parseJsonText(result.body);

  if (result.status < 200 || result.status >= 300) {
    const error = readApiError(payload);
    return {
      ok: false,
      status: result.status,
      error: error === null ? API_UNAVAILABLE_ERROR : error,
    };
  }

  const mapped = mapPayload(payload);
  if (mapped === null) {
    return {
      ok: false,
      status: HTTP_STATUS_BAD_GATEWAY,
      error: INVALID_API_PAYLOAD_ERROR,
    };
  }

  return {
    ok: true,
    status: result.status,
    data: mapped,
    setCookie: result.setCookie,
  };
}
