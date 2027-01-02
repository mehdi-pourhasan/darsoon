import type { SearchParamValue } from "@/models/search-params";

export function readSearchParam(value: SearchParamValue): string | null {
  if (typeof value === "string" && value.length > 0) return value;
  return null;
}
