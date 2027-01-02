import { API_ACCOUNT_PHOTO_PATH } from "@/constants/api";
import { forwardApi } from "@/lib/bff/forward-api";
import { forwardPhoto } from "@/lib/bff/forward-photo";

export async function GET() {
  return forwardPhoto();
}

export async function POST(request: Request) {
  return forwardApi({
    path: API_ACCOUNT_PHOTO_PATH,
    method: "POST",
    body: await request.formData(),
    search: null,
    requireSession: true,
  });
}
