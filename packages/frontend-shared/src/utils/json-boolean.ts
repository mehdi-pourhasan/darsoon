import { isJsonObject } from "./is-json-object";

export function jsonBoolean(payload: unknown, key: string): boolean | null {
  if (!isJsonObject(payload)) return null;
  const value = payload[key];
  return typeof value === "boolean" ? value : null;
}
