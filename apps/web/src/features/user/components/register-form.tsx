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
import { Button } from "@darsikhoon/ui/button/button";
import { Field } from "@darsikhoon/ui/field/field";
import { Input } from "@darsikhoon/ui/input/input";
import { Select } from "@darsikhoon/ui/select/select";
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
      <Field label={t("firstName")}>
        <Input name="firstName" type="text" defaultValue="" disabled={false} />
      </Field>
      <Field label={t("lastName")}>
        <Input name="lastName" type="text" defaultValue="" disabled={false} />
      </Field>
      <Field label={t("email")}>
        <Input name="email" type="email" defaultValue="" disabled={false} />
      </Field>
      <Field label={t("password")}>
        <Input name="password" type="password" defaultValue="" disabled={false} />
      </Field>
      <Field label={t("phone")}>
        <Input name="phone" type="text" defaultValue="" disabled={false} />
      </Field>
      <Field label={t("birthDate")}>
        <Input name="birthDate" type="date" defaultValue="" disabled={false} />
      </Field>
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
      <Field label={t("howHeard")}>
        <Select
          name="howHeard"
          defaultValue={HOW_HEARD_FRIEND}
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
        <Input name="referralCode" type="text" defaultValue="" disabled={false} />
      </Field>
      {state.error ? <p className="text-sm text-red-700">{state.error}</p> : null}
      <Button type="submit" variant="primary" disabled={pending} onClick={null}>
        {t("submitRegister")}
      </Button>
    </form>
  );
}
