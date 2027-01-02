import { API_ACCOUNT_LEARNERS_PATH } from "@/constants/api";
import { forwardApi } from "@/lib/bff/forward-api";

export async function GET(_request: Request, context: { params: Promise<{ learnerId: string }> }) {
  const { learnerId } = await context.params;
  return forwardApi({
    path: `${API_ACCOUNT_LEARNERS_PATH}/${learnerId}`,
    method: "GET",
    body: null,
    search: null,
    requireSession: true,
  });
}

export async function PUT(request: Request, context: { params: Promise<{ learnerId: string }> }) {
  const { learnerId } = await context.params;
  return forwardApi({
    path: `${API_ACCOUNT_LEARNERS_PATH}/${learnerId}`,
    method: "PUT",
    body: await request.text(),
    search: null,
    requireSession: true,
  });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ learnerId: string }> },
) {
  const { learnerId } = await context.params;
  return forwardApi({
    path: `${API_ACCOUNT_LEARNERS_PATH}/${learnerId}`,
    method: "DELETE",
    body: null,
    search: null,
    requireSession: true,
  });
}
