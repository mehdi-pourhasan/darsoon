import { forwardMe } from "@/lib/bff/forward-me";

export async function GET() {
  return forwardMe();
}
