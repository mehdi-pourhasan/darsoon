import { isJsonObject } from "./is-json-object";

export function jsonStringList(payload: unknown, key: string): string[] | null {
  if (!isJsonObject(payload)) return null;
  const value = payload[key];
  if (!Array.isArray(value)) return null;
  const items: string[] = [];
  for (const item of value) {
    if (typeof item !== "string") return null;
    items.push(item);
  }
  return items;
}
