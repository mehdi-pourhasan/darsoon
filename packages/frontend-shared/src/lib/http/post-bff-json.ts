import { JSON_CONTENT_TYPE } from "../../constants/http/json-content-type";
import { parseJsonText } from "../../utils/parse-json-text";
import { apiErrorSchema } from "../../models/api-error";
import type { BffPostResult } from "../../models/bff-post-result";

export async function postBffJson(path: string, body: unknown): Promise<BffPostResult> {
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": JSON_CONTENT_TYPE },
      body: JSON.stringify(body),
    });

    if (response.ok) return { ok: true };

    const parsed = apiErrorSchema.safeParse(parseJsonText(await response.text()));
    return { ok: false, error: parsed.success ? parsed.data.error : null };
  } catch {
    return { ok: false, error: null };
  }
}
