import { isJsonObject } from "./is-json-object";

export function jsonString(payload: unknown, key: string): string | null {
  if (!isJsonObject(payload)) return null;
  const value = payload[key];
  return typeof value === "string" ? value : null;
}
