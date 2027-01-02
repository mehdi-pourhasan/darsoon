import "server-only";

import { requestApiJson } from "@darsikhoon/frontend-shared/lib/http/request-api-json";
import type { PayloadMapper } from "@darsikhoon/frontend-shared/models/payload-mapper";

export async function loadPublicJson<T>(
  path: string,
  mapPayload: PayloadMapper<T>,
): Promise<T | null> {
  const result = await requestApiJson(
    {
      path,
      method: "GET",
      body: null,
      cookie: null,
      contentType: null,
      search: null,
    },
    mapPayload,
  );

  return result.ok ? result.data : null;
}
