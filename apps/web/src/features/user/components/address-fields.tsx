"use client";

import { useLocale, useTranslations } from "next-intl";
import { BFF_LOCATIONS_COUNTRIES_PATH } from "@/constants/routes";
import { SearchableSelect } from "@/features/user/components/searchable-select";
import { useLocationOptions } from "@/features/user/hooks/use-location-options";
import type { AddressFieldsProps } from "@/models/location-select";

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
        options={countries}
        value={countryCode}
        locale={labelLocale}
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
        options={provinces}
        value={provinceCode}
        locale={labelLocale}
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
        options={cities}
        value={cityCode}
        locale={labelLocale}
        disabled={provinceCode.length === 0}
        searchPlaceholder={t("searchLocation")}
        emptyLabel={t("noMatches")}
        onChange={onCityChange}
      />
      <label className="flex flex-col gap-1 text-sm">
        {t("addressLine")}
        <textarea
          name="addressLine"
          defaultValue={addressLine}
          className="min-h-24 rounded-lg border border-stone-300 px-3 py-2"
        />
      </label>
    </>
  );
}
