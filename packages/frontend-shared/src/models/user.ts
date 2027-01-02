import { jsonBoolean } from "../utils/json-boolean";
import { jsonString } from "../utils/json-string";
import { jsonStringList } from "../utils/json-string-list";

export type CurrentUser = {
  id: string;
  email: string;
  displayName: string;
  firstName: string;
  lastName: string;
  emailConfirmed: boolean;
  roles: string[];
};

export function mapCurrentUser(payload: unknown): CurrentUser | null {
  const id = jsonString(payload, "id");
  const email = jsonString(payload, "email");
  const displayName = jsonString(payload, "displayName");
  const firstName = jsonString(payload, "firstName");
  const lastName = jsonString(payload, "lastName");
  const emailConfirmed = jsonBoolean(payload, "emailConfirmed");
  const roles = jsonStringList(payload, "roles");
  if (
    id === null ||
    email === null ||
    displayName === null ||
    firstName === null ||
    lastName === null ||
    emailConfirmed === null ||
    roles === null
  ) {
    return null;
  }

  return { id, email, displayName, firstName, lastName, emailConfirmed, roles };
}
