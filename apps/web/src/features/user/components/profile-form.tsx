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
import { Button } from "@darsikhoon/ui/button/button";
import { Field } from "@darsikhoon/ui/field/field";
import { Input } from "@darsikhoon/ui/input/input";
import { Select } from "@darsikhoon/ui/select/select";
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
      <Field label={t("firstName")}>
        <Input name="firstName" type="text" defaultValue={profile.firstName} disabled={false} />
      </Field>
      <Field label={t("lastName")}>
        <Input name="lastName" type="text" defaultValue={profile.lastName} disabled={false} />
      </Field>
      <Field label={t("phone")}>
        <Input name="phone" type="text" defaultValue={profile.phone} disabled={false} />
      </Field>
      <Field label={t("birthDate")}>
        <Input
          name="birthDate"
          type="date"
          defaultValue={profile.birthDate === null ? "" : profile.birthDate}
          disabled={false}
        />
      </Field>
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
      <Field label={t("howHeard")}>
        <Select
          name="howHeard"
          defaultValue={profile.howHeard}
          disabled={false}
          options={[
            { value: HOW_HEARD_FRIEND, label: t("howHeardFriend") },
            { value: HOW_HEARD_SEARCH, label: t("howHeardSearch") },
            { value: HOW_HEARD_SOCIAL, label: t("howHeardSocial") },
            { value: HOW_HEARD_ADVERTISEMENT, label: t("howHeardAdvertisement") },
            { value: HOW_HEARD_OTHER, label: t("howHeardOther") },
          ]}
        />
      </Field>
      <Field label={t("referralCode")}>
        <Input
          name="referralCode"
          type="text"
          defaultValue={profile.referralCode}
          disabled={false}
        />
      </Field>
      {state.error ? <p className="text-sm text-red-700">{state.error}</p> : null}
      <Button type="submit" variant="primary" disabled={pending} onClick={null}>
        {t("submitProfile")}
      </Button>
    </form>
  );
}
