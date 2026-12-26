import { proxyAdminRoute } from "@/lib/bff/proxy-admin";
import type { AdminRouteContext } from "@/models/admin-route-context";

export async function GET(request: Request, context: AdminRouteContext) {
  return proxyAdminRoute(request, context);
}

export async function POST(request: Request, context: AdminRouteContext) {
  return proxyAdminRoute(request, context);
}

export async function PUT(request: Request, context: AdminRouteContext) {
  return proxyAdminRoute(request, context);
}

export async function PATCH(request: Request, context: AdminRouteContext) {
  return proxyAdminRoute(request, context);
}

export async function DELETE(request: Request, context: AdminRouteContext) {
  return proxyAdminRoute(request, context);
}
