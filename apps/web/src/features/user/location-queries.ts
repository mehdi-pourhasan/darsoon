import "server-only";

import { API_LOCATIONS_COUNTRIES_PATH } from "@/constants/api";
import { loadPublicJson } from "@/lib/queries/load-public-json";
import { mapLocationList } from "@darsikhoon/frontend-shared/models/location";
import type { LocationOption } from "@darsikhoon/frontend-shared/models/location";

export async function loadCountries(): Promise<LocationOption[] | null> {
  return loadPublicJson(API_LOCATIONS_COUNTRIES_PATH, mapLocationList);
}
