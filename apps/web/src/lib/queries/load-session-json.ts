import "server-only";

import { requestApiJson } from "@darsikhoon/frontend-shared/lib/http/request-api-json";
import type { PayloadMapper } from "@darsikhoon/frontend-shared/models/payload-mapper";
import { readWebSession } from "@/lib/session/web-session";

export async function loadSessionJson<T>(
  path: string,
  mapPayload: PayloadMapper<T>,
): Promise<T | null> {
  const session = await readWebSession();
  if (session === null) return null;

  const result = await requestApiJson(
    {
      path,
      method: "GET",
      body: null,
      cookie: session,
      contentType: null,
      search: null,
    },
    mapPayload,
  );

  return result.ok ? result.data : null;
}
