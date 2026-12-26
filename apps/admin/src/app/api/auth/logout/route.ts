import { logoutAdminSession } from "@/lib/bff/logout-session";

export async function POST() {
  return logoutAdminSession();
}
