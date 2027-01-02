import { API_ACCOUNT_PROFILE_PATH } from "@/constants/api";
import { forwardApi } from "@/lib/bff/forward-api";

export async function GET() {
  return forwardApi({
    path: API_ACCOUNT_PROFILE_PATH,
    method: "GET",
    body: null,
    search: null,
    requireSession: true,
  });
}

export async function PUT(request: Request) {
  return forwardApi({
    path: API_ACCOUNT_PROFILE_PATH,
    method: "PUT",
    body: await request.text(),
    search: null,
    requireSession: true,
  });
}
