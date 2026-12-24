import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { apiBaseUrl, decodeSession, WEB_SESSION_COOKIE } from "@/lib/session";

export async function GET() {
  const cookieStore = await cookies();
  const encoded = cookieStore.get(WEB_SESSION_COOKIE)?.value;
  const session = encoded ? decodeSession(encoded) : null;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const apiResponse = await fetch(`${apiBaseUrl()}/api/auth/me`, {
      headers: { cookie: session },
      cache: "no-store",
    });
    const payload = await apiResponse.text();
    return new NextResponse(payload, {
      status: apiResponse.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    return NextResponse.json({ error: "API unavailable" }, { status: 503 });
  }
}
