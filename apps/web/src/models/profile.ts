import { jsonBoolean } from "@darsikhoon/frontend-shared/utils/json-boolean";
import { jsonString } from "@darsikhoon/frontend-shared/utils/json-string";
import { jsonStringOrNull } from "@darsikhoon/frontend-shared/utils/json-string-or-null";

export type AccountProfile = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  displayName: string;
  phone: string;
  birthDate: string | null;
  countryCode: string;
  provinceCode: string;
  cityCode: string;
  addressLine: string;
  howHeard: string;
  referralCode: string;
  membershipDate: string;
  hasPhoto: boolean;
  emailConfirmed: boolean;
};

export function mapAccountProfile(payload: unknown): AccountProfile | null {
  const id = jsonString(payload, "id");
  const email = jsonString(payload, "email");
  const firstName = jsonString(payload, "firstName");
  const lastName = jsonString(payload, "lastName");
  const displayName = jsonString(payload, "displayName");
  const phone = jsonString(payload, "phone");
  const birthDate = jsonStringOrNull(payload, "birthDate");
  const countryCode = jsonString(payload, "countryCode");
  const provinceCode = jsonString(payload, "provinceCode");
  const cityCode = jsonString(payload, "cityCode");
  const addressLine = jsonString(payload, "addressLine");
  const howHeard = jsonString(payload, "howHeard");
  const referralCode = jsonString(payload, "referralCode");
  const membershipDate = jsonString(payload, "membershipDate");
  const hasPhoto = jsonBoolean(payload, "hasPhoto");
  const emailConfirmed = jsonBoolean(payload, "emailConfirmed");
  if (
    id === null ||
    email === null ||
    firstName === null ||
    lastName === null ||
    displayName === null ||
    phone === null ||
    birthDate === undefined ||
    countryCode === null ||
    provinceCode === null ||
    cityCode === null ||
    addressLine === null ||
    howHeard === null ||
    referralCode === null ||
    membershipDate === null ||
    hasPhoto === null ||
    emailConfirmed === null
  ) {
    return null;
  }

  return {
    id,
    email,
    firstName,
    lastName,
    displayName,
    phone,
    birthDate,
    countryCode,
    provinceCode,
    cityCode,
    addressLine,
    howHeard,
    referralCode,
    membershipDate,
    hasPhoto,
    emailConfirmed,
  };
}
