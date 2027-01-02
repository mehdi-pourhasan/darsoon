import { loginAdmin } from "@/lib/bff/admin-login";

export async function POST(request: Request) {
  return loginAdmin(await request.text());
}
