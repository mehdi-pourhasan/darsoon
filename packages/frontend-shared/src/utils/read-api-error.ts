import { isJsonObject } from "./is-json-object";

export function readApiError(payload: unknown): string | null {
  if (!isJsonObject(payload)) return null;

  const error = payload.error;
  if (typeof error === "string" && error.length > 0) return error;

  const errors = payload.errors;
  if (isJsonObject(errors)) {
    const messages: string[] = [];
    for (const value of Object.values(errors)) {
      if (!Array.isArray(value)) continue;
      for (const item of value) {
        if (typeof item === "string" && item.length > 0) messages.push(item);
      }
    }
    if (messages.length > 0) return messages.join(" ");
  }

  const title = payload.title;
  return typeof title === "string" && title.length > 0 ? title : null;
}
