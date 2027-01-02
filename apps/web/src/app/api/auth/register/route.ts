import { forwardAuth } from "@/lib/bff/forward-auth";

export async function POST(request: Request) {
  return forwardAuth({ action: "register", body: await request.text() });
}
