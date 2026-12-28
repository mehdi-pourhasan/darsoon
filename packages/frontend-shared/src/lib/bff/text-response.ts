import { NextResponse } from "next/server";
import { JSON_CONTENT_TYPE } from "../../constants/http/json-content-type";
import type { ApiTextSuccess } from "../../models/api-text-success";

export function textResponse(result: ApiTextSuccess) {
  return new NextResponse(result.body, {
    status: result.status,
    headers: {
      "Content-Type": result.contentType === null ? JSON_CONTENT_TYPE : result.contentType,
    },
  });
}
