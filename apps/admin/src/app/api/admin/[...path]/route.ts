import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, apiBaseUrl, decodeSession } from "@/lib/session";

async function proxy(request: Request, path: string[]) {
  const cookieStore = await cookies();
  const encoded = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  const session = encoded ? decodeSession(encoded) : null;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(request.url);
  try {
    const apiResponse = await fetch(`${apiBaseUrl()}/api/admin/${path.join("/")}${url.search}`, {
      method: request.method,
      headers: {
        cookie: session,
        "Content-Type": request.headers.get("Content-Type") ?? "application/json",
      },
      body:
        request.method === "GET" || request.method === "HEAD" ? undefined : await request.text(),
      cache: "no-store",
    });
    const payload = await apiResponse.text();
    return new NextResponse(payload, {
      status: apiResponse.status,
      headers: { "Content-Type": apiResponse.headers.get("Content-Type") ?? "application/json" },
    });
  } catch {
    return NextResponse.json({ error: "API unavailable" }, { status: 503 });
  }
}

export async function GET(request: Request, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  return proxy(request, path);
}
