import { NextResponse } from "next/server";
import { JSON_CONTENT_TYPE, HTTP_STATUS_NO_CONTENT } from "../../constants/http";
import type { ApiTextSuccess } from "../../models/api-text-success";

export function textResponse(result: ApiTextSuccess) {
  if (result.status === HTTP_STATUS_NO_CONTENT) {
    return new NextResponse(null, { status: HTTP_STATUS_NO_CONTENT });
  }

  return new NextResponse(result.body, {
    status: result.status,
    headers: {
      "Content-Type": result.contentType === null ? JSON_CONTENT_TYPE : result.contentType,
    },
  });
}
