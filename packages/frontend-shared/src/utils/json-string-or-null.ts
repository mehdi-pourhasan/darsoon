import { isJsonObject } from "./is-json-object";

export function jsonStringOrNull(payload: unknown, key: string): string | null | undefined {
  if (!isJsonObject(payload)) return undefined;
  const value = payload[key];
  if (value === null) return null;
  return typeof value === "string" ? value : undefined;
}
