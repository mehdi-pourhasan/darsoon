import { sendBffJson } from "./send-bff-json";
import type { BffPostResult } from "../../models/bff-post-result";

export async function postBffJson(path: string, body: unknown): Promise<BffPostResult> {
  return sendBffJson(path, "POST", body);
}
