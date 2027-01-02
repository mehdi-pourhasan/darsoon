import "server-only";

import { API_ACCOUNT_PROFILE_PATH } from "@/constants/api";
import { loadSessionJson } from "@/lib/queries/load-session-json";
import { mapAccountProfile } from "@/models/profile";
import type { AccountProfile } from "@/models/profile";

export async function loadAccountProfile(): Promise<AccountProfile | null> {
  return loadSessionJson(API_ACCOUNT_PROFILE_PATH, mapAccountProfile);
}
