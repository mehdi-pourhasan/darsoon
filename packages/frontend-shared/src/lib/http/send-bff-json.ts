import { JSON_CONTENT_TYPE } from "../../constants/http";
import { parseJsonText } from "../../utils/parse-json-text";
import { readApiError } from "../../utils/read-api-error";
import type { BffPostResult } from "../../models/bff-post-result";

export async function sendBffJson(
  path: string,
  method: string,
  body: unknown,
): Promise<BffPostResult> {
  try {
    const response = await fetch(path, {
      method,
      headers: { "Content-Type": JSON_CONTENT_TYPE },
      body: JSON.stringify(body),
    });

    if (response.ok) return { ok: true };

    return { ok: false, error: readApiError(parseJsonText(await response.text())) };
  } catch {
    return { ok: false, error: null };
  }
}
