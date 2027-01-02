"use client";

import { useLocale, useTranslations } from "next-intl";
import { BFF_LOCATIONS_COUNTRIES_PATH } from "@/constants/routes";
import { useLocationOptions } from "@/features/user/hooks/use-location-options";
import { Field } from "@darsikhoon/ui/field/field";
import { SearchableSelect } from "@darsikhoon/ui/searchable-select/searchable-select";
import { Textarea } from "@darsikhoon/ui/textarea/textarea";
import type { LocationOption } from "@darsikhoon/frontend-shared/models/location";
import type { AddressFieldsProps } from "@/models/location-select";

function toSelectOptions(options: LocationOption[], locale: string) {
  return options.map((option) => ({
    value: option.code,
    label: locale === "fa" ? option.nameFa : option.nameEn,
  }));
}

export function AddressFields({
  countries,
  locale,
  countryCode,
  provinceCode,
  cityCode,
  addressLine,
  onCountryChange,
  onProvinceChange,
  onCityChange,
}: AddressFieldsProps) {
  const t = useTranslations();
  const currentLocale = useLocale();
  const labelLocale = locale.length > 0 ? locale : currentLocale;
  const provincePath =
    countryCode.length === 0 ? null : `${BFF_LOCATIONS_COUNTRIES_PATH}/${countryCode}/provinces`;
  const cityPath =
    countryCode.length === 0 || provinceCode.length === 0
      ? null
      : `${BFF_LOCATIONS_COUNTRIES_PATH}/${countryCode}/provinces/${provinceCode}/cities`;
  const provinces = useLocationOptions(provincePath);
  const cities = useLocationOptions(cityPath);

  return (
    <>
      <SearchableSelect
        name="countryCode"
        label={t("country")}
        options={toSelectOptions(countries, labelLocale)}
        value={countryCode}
        disabled={false}
        searchPlaceholder={t("searchLocation")}
        emptyLabel={t("noMatches")}
        onChange={(value) => {
          onCountryChange(value);
          onProvinceChange("");
          onCityChange("");
        }}
      />
      <SearchableSelect
        name="provinceCode"
        label={t("province")}
        options={toSelectOptions(provinces, labelLocale)}
        value={provinceCode}
        disabled={countryCode.length === 0}
        searchPlaceholder={t("searchLocation")}
        emptyLabel={t("noMatches")}
        onChange={(value) => {
          onProvinceChange(value);
          onCityChange("");
        }}
      />
      <SearchableSelect
        name="cityCode"
        label={t("city")}
        options={toSelectOptions(cities, labelLocale)}
        value={cityCode}
        disabled={provinceCode.length === 0}
        searchPlaceholder={t("searchLocation")}
        emptyLabel={t("noMatches")}
        onChange={onCityChange}
      />
      <Field label={t("addressLine")}>
        <Textarea name="addressLine" defaultValue={addressLine} disabled={false} />
      </Field>
    </>
  );
}
