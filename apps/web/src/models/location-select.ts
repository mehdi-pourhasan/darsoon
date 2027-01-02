import type { LocationOption } from "@darsikhoon/frontend-shared/models/location";

export type AddressFieldsProps = {
  countries: LocationOption[];
  locale: string;
  countryCode: string;
  provinceCode: string;
  cityCode: string;
  addressLine: string;
  onCountryChange: (value: string) => void;
  onProvinceChange: (value: string) => void;
  onCityChange: (value: string) => void;
};
