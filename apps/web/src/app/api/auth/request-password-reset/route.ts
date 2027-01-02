import { API_AUTH_REQUEST_RESET_PATH } from "@/constants/api";
import { forwardApi } from "@/lib/bff/forward-api";

export async function POST(request: Request) {
  return forwardApi({
    path: API_AUTH_REQUEST_RESET_PATH,
    method: "POST",
    body: await request.text(),
    search: null,
    requireSession: false,
  });
}
