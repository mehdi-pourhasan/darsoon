import { jsonString } from "../utils/json-string";

export type LocationOption = {
  code: string;
  nameEn: string;
  nameFa: string;
};

export function mapLocationOption(payload: unknown): LocationOption | null {
  const code = jsonString(payload, "code");
  const nameEn = jsonString(payload, "nameEn");
  const nameFa = jsonString(payload, "nameFa");
  if (code === null || nameEn === null || nameFa === null) return null;
  return { code, nameEn, nameFa };
}

export function mapLocationList(payload: unknown): LocationOption[] | null {
  if (!Array.isArray(payload)) return null;
  const items: LocationOption[] = [];
  for (const item of payload) {
    const mapped = mapLocationOption(item);
    if (mapped === null) return null;
    items.push(mapped);
  }
  return items;
}
