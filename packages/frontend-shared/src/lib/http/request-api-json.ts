import "server-only";

import type { ZodType } from "zod";
import { API_UNAVAILABLE_ERROR } from "../../constants/http/api-unavailable-error";
import { HTTP_STATUS_BAD_GATEWAY } from "../../constants/http/status-bad-gateway";
import { INVALID_API_PAYLOAD_ERROR } from "../../constants/http/invalid-api-payload-error";
import { requestApi } from "./request-api";
import { parseJsonText } from "../../utils/parse-json-text";
import { apiErrorSchema } from "../../models/api-error";
import type { ApiJsonResult } from "../../models/api-json-result";
import type { ApiRequestInput } from "../../models/api-request-input";

export async function requestApiJson<T>(
  input: ApiRequestInput,
  schema: ZodType<T>,
): Promise<ApiJsonResult<T>> {
  const result = await requestApi(input);
  if (!result.ok) return result;

  const payload = parseJsonText(result.body);

  if (result.status < 200 || result.status >= 300) {
    const errorBody = apiErrorSchema.safeParse(payload);
    const error =
      errorBody.success && errorBody.data.error !== null
        ? errorBody.data.error
        : API_UNAVAILABLE_ERROR;
    return {
      ok: false,
      status: result.status,
      error,
    };
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return {
      ok: false,
      status: HTTP_STATUS_BAD_GATEWAY,
      error: INVALID_API_PAYLOAD_ERROR,
    };
  }

  return {
    ok: true,
    status: result.status,
    data: parsed.data,
    setCookie: result.setCookie,
  };
}
