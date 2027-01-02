"use client";

import { useActionState, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ACCOUNT_PATH, BFF_PROFILE_PATH } from "@/constants/routes";
import {
  HOW_HEARD_ADVERTISEMENT,
  HOW_HEARD_FRIEND,
  HOW_HEARD_OTHER,
  HOW_HEARD_SEARCH,
  HOW_HEARD_SOCIAL,
} from "@/constants/how-heard";
import { AddressFields } from "@/features/user/components/address-fields";
import { useRouter } from "@darsikhoon/frontend-shared/i18n/navigation";
import { sendBffJson } from "@darsikhoon/frontend-shared/lib/http/send-bff-json";
import { readFormBody } from "@darsikhoon/frontend-shared/utils/read-form-body";
import type { AuthFormState } from "@darsikhoon/frontend-shared/models/auth-form-state";
import type { ProfileFormProps } from "@/models/profile-form";

export function ProfileForm({ profile, countries }: ProfileFormProps) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [countryCode, setCountryCode] = useState(profile.countryCode);
  const [provinceCode, setProvinceCode] = useState(profile.provinceCode);
  const [cityCode, setCityCode] = useState(profile.cityCode);
  const [state, formAction, pending] = useActionState(
    async (_previous: AuthFormState, formData: FormData): Promise<AuthFormState> => {
      const result = await sendBffJson(BFF_PROFILE_PATH, "PUT", readFormBody(formData));
      if (!result.ok) return { error: result.error === null ? t("apiDown") : result.error };
      router.push(ACCOUNT_PATH);
      router.refresh();
      return { error: null };
    },
    { error: null },
  );

  return (
    <form
      action={formAction}
      noValidate
      className="flex max-w-md flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm"
    >
      <label className="flex flex-col gap-1 text-sm">
        {t("firstName")}
        <input
          name="firstName"
          defaultValue={profile.firstName}
          className="rounded-lg border border-stone-300 px-3 py-2"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {t("lastName")}
        <input
          name="lastName"
          defaultValue={profile.lastName}
          className="rounded-lg border border-stone-300 px-3 py-2"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {t("phone")}
        <input
          name="phone"
          defaultValue={profile.phone}
          className="rounded-lg border border-stone-300 px-3 py-2"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {t("birthDate")}
        <input
          name="birthDate"
          type="date"
          defaultValue={profile.birthDate === null ? "" : profile.birthDate}
          className="rounded-lg border border-stone-300 px-3 py-2"
        />
      </label>
      <AddressFields
        countries={countries}
        locale={locale}
        countryCode={countryCode}
        provinceCode={provinceCode}
        cityCode={cityCode}
        addressLine={profile.addressLine}
        onCountryChange={setCountryCode}
        onProvinceChange={setProvinceCode}
        onCityChange={setCityCode}
      />
      <label className="flex flex-col gap-1 text-sm">
        {t("howHeard")}
        <select
          name="howHeard"
          defaultValue={profile.howHeard}
          className="rounded-lg border border-stone-300 px-3 py-2"
        >
          <option value={HOW_HEARD_FRIEND}>{t("howHeardFriend")}</option>
          <option value={HOW_HEARD_SEARCH}>{t("howHeardSearch")}</option>
          <option value={HOW_HEARD_SOCIAL}>{t("howHeardSocial")}</option>
          <option value={HOW_HEARD_ADVERTISEMENT}>{t("howHeardAdvertisement")}</option>
          <option value={HOW_HEARD_OTHER}>{t("howHeardOther")}</option>
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {t("referralCode")}
        <input
          name="referralCode"
          defaultValue={profile.referralCode}
          className="rounded-lg border border-stone-300 px-3 py-2"
        />
      </label>
      {state.error ? <p className="text-sm text-red-700">{state.error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-teal-800 px-4 py-2 text-white disabled:opacity-60"
      >
        {t("submitProfile")}
      </button>
    </form>
  );
}
