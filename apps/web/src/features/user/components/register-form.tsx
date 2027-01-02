"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ACCOUNT_PATH, BFF_REGISTER_PATH } from "@/constants/routes";
import {
  HOW_HEARD_ADVERTISEMENT,
  HOW_HEARD_FRIEND,
  HOW_HEARD_OTHER,
  HOW_HEARD_SEARCH,
  HOW_HEARD_SOCIAL,
} from "@/constants/how-heard";
import { AddressFields } from "@/features/user/components/address-fields";
import { useAuthForm } from "@darsikhoon/frontend-shared/features/user/hooks/use-auth-form";
import type { RegisterFormProps } from "@/models/register-form";

export function RegisterForm({ countries }: RegisterFormProps) {
  const t = useTranslations();
  const locale = useLocale();
  const [countryCode, setCountryCode] = useState("");
  const [provinceCode, setProvinceCode] = useState("");
  const [cityCode, setCityCode] = useState("");
  const [state, formAction, pending] = useAuthForm(BFF_REGISTER_PATH, ACCOUNT_PATH);

  return (
    <form
      action={formAction}
      noValidate
      className="flex max-w-md flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm"
    >
      <label className="flex flex-col gap-1 text-sm">
        {t("firstName")}
        <input name="firstName" className="rounded-lg border border-stone-300 px-3 py-2" />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {t("lastName")}
        <input name="lastName" className="rounded-lg border border-stone-300 px-3 py-2" />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {t("email")}
        <input name="email" type="email" className="rounded-lg border border-stone-300 px-3 py-2" />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {t("password")}
        <input
          name="password"
          type="password"
          className="rounded-lg border border-stone-300 px-3 py-2"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {t("phone")}
        <input name="phone" className="rounded-lg border border-stone-300 px-3 py-2" />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {t("birthDate")}
        <input
          name="birthDate"
          type="date"
          className="rounded-lg border border-stone-300 px-3 py-2"
        />
      </label>
      <AddressFields
        countries={countries}
        locale={locale}
        countryCode={countryCode}
        provinceCode={provinceCode}
        cityCode={cityCode}
        addressLine=""
        onCountryChange={setCountryCode}
        onProvinceChange={setProvinceCode}
        onCityChange={setCityCode}
      />
      <label className="flex flex-col gap-1 text-sm">
        {t("howHeard")}
        <select name="howHeard" className="rounded-lg border border-stone-300 px-3 py-2">
          <option value={HOW_HEARD_FRIEND}>{t("howHeardFriend")}</option>
          <option value={HOW_HEARD_SEARCH}>{t("howHeardSearch")}</option>
          <option value={HOW_HEARD_SOCIAL}>{t("howHeardSocial")}</option>
          <option value={HOW_HEARD_ADVERTISEMENT}>{t("howHeardAdvertisement")}</option>
          <option value={HOW_HEARD_OTHER}>{t("howHeardOther")}</option>
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {t("referralCode")}
        <input name="referralCode" className="rounded-lg border border-stone-300 px-3 py-2" />
      </label>
      {state.error ? <p className="text-sm text-red-700">{state.error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-teal-800 px-4 py-2 text-white disabled:opacity-60"
      >
        {t("submitRegister")}
      </button>
    </form>
  );
}
