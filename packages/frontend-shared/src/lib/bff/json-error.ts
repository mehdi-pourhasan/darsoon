import { NextResponse } from "next/server";
import { JSON_CONTENT_TYPE } from "../../constants/http/json-content-type";

export function jsonError(error: string, status: number) {
  return NextResponse.json({ error }, { status, headers: { "Content-Type": JSON_CONTENT_TYPE } });
}
