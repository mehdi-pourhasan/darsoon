import { API_ACCOUNT_LEARNERS_PATH } from "@/constants/api";
import { forwardApi } from "@/lib/bff/forward-api";

export async function GET() {
  return forwardApi({
    path: API_ACCOUNT_LEARNERS_PATH,
    method: "GET",
    body: null,
    search: null,
    requireSession: true,
  });
}

export async function POST(request: Request) {
  return forwardApi({
    path: API_ACCOUNT_LEARNERS_PATH,
    method: "POST",
    body: await request.text(),
    search: null,
    requireSession: true,
  });
}
