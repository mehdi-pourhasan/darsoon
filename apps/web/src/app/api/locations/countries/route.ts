import { API_LOCATIONS_COUNTRIES_PATH } from "@/constants/api";
import { forwardApi } from "@/lib/bff/forward-api";

export async function GET() {
  return forwardApi({
    path: API_LOCATIONS_COUNTRIES_PATH,
    method: "GET",
    body: null,
    search: null,
    requireSession: false,
  });
}
