import { API_LOCATIONS_COUNTRIES_PATH } from "@/constants/api";
import { forwardApi } from "@/lib/bff/forward-api";

export async function GET(
  _request: Request,
  context: { params: Promise<{ countryCode: string; provinceCode: string }> },
) {
  const { countryCode, provinceCode } = await context.params;
  return forwardApi({
    path: `${API_LOCATIONS_COUNTRIES_PATH}/${countryCode}/provinces/${provinceCode}/cities`,
    method: "GET",
    body: null,
    search: null,
    requireSession: false,
  });
}
