import { logoutWebSession } from "@/lib/bff/logout-session";

export async function POST() {
  return logoutWebSession();
}
