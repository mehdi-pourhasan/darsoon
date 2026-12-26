import { HTTP_STATUS_BAD_REQUEST } from "@/constants/http/status-bad-request";
import { INVALID_INPUT_ERROR } from "@/constants/http/invalid-input-error";
import { jsonError } from "@/lib/bff/json-error";
import { forwardAuth } from "@/lib/bff/forward-auth";
import { readRequestJson } from "@/utils/read-request-json";
import { registerSchema } from "@/models/auth";

export async function POST(request: Request) {
  const parsed = registerSchema.safeParse(await readRequestJson(request));
  if (!parsed.success) return jsonError(INVALID_INPUT_ERROR, HTTP_STATUS_BAD_REQUEST);
  return forwardAuth({ action: "register", body: parsed.data });
}
