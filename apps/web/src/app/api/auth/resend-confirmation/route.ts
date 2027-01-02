import { API_AUTH_RESEND_CONFIRMATION_PATH } from "@/constants/api";
import { forwardApi } from "@/lib/bff/forward-api";

export async function POST() {
  return forwardApi({
    path: API_AUTH_RESEND_CONFIRMATION_PATH,
    method: "POST",
    body: null,
    search: null,
    requireSession: true,
  });
}
