import { JSON_CONTENT_TYPE } from "../../constants/http";
import type { ApiRequestInput } from "../../models/api-request-input";

export function apiRequestUrl(baseUrl: string, input: ApiRequestInput): string {
  const search = input.search === null ? "" : input.search;
  return `${baseUrl}${input.path}${search}`;
}

export function apiRequestInit(input: ApiRequestInput): RequestInit {
  return {
    method: input.method,
    headers: apiRequestHeaders(input),
    body: input.body === null ? undefined : input.body,
    cache: "no-store",
  };
}

function apiRequestHeaders(input: ApiRequestInput): Headers {
  const headers = new Headers();
  const contentType = apiContentType(input);
  if (contentType !== null) headers.set("Content-Type", contentType);
  if (input.cookie !== null) headers.set("cookie", input.cookie);
  return headers;
}

function apiContentType(input: ApiRequestInput): string | null {
  if (input.body instanceof FormData) return input.contentType;
  if (input.body === null) return input.contentType;
  return input.contentType === null ? JSON_CONTENT_TYPE : input.contentType;
}
