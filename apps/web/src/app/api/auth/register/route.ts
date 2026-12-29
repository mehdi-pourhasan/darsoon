import { HTTP_STATUS_BAD_REQUEST } from "@darsikhoon/frontend-shared/constants/http/status-bad-request";
import { INVALID_INPUT_ERROR } from "@darsikhoon/frontend-shared/constants/http/invalid-input-error";
import { jsonError } from "@darsikhoon/frontend-shared/lib/bff/json-error";
import { forwardAuth } from "@/lib/bff/forward-auth";
import { readRequestJson } from "@darsikhoon/frontend-shared/utils/read-request-json";
import { registerSchema } from "@/models/auth";

export async function POST(request: Request) {
  const parsed = registerSchema.safeParse(await readRequestJson(request));
  if (!parsed.success) return jsonError(INVALID_INPUT_ERROR, HTTP_STATUS_BAD_REQUEST);
  return forwardAuth({ action: "register", body: parsed.data });
}
