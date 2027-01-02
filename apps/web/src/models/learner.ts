import { jsonString } from "@darsikhoon/frontend-shared/utils/json-string";

export type Learner = {
  id: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  phone: string;
};

export function mapLearner(payload: unknown): Learner | null {
  const id = jsonString(payload, "id");
  const firstName = jsonString(payload, "firstName");
  const lastName = jsonString(payload, "lastName");
  const birthDate = jsonString(payload, "birthDate");
  const phone = jsonString(payload, "phone");
  if (
    id === null ||
    firstName === null ||
    lastName === null ||
    birthDate === null ||
    phone === null
  ) {
    return null;
  }
  return { id, firstName, lastName, birthDate, phone };
}

export function mapLearnerList(payload: unknown): Learner[] | null {
  if (!Array.isArray(payload)) return null;
  const items: Learner[] = [];
  for (const item of payload) {
    const mapped = mapLearner(item);
    if (mapped === null) return null;
    items.push(mapped);
  }
  return items;
}
