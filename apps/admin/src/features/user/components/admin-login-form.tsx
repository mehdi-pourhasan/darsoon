"use client";

import { useTranslations } from "next-intl";
import { BFF_LOGIN_PATH } from "@darsikhoon/frontend-shared/constants/routes";
import { DASHBOARD_PATH } from "@/constants/routes";
import { useAuthForm } from "@darsikhoon/frontend-shared/features/user/hooks/use-auth-form";
import { Button } from "@darsikhoon/ui/button/button";
import { Field } from "@darsikhoon/ui/field/field";
import { Input } from "@darsikhoon/ui/input/input";

export function AdminLoginForm() {
  const t = useTranslations();
  const [state, formAction, pending] = useAuthForm(BFF_LOGIN_PATH, DASHBOARD_PATH);

  return (
    <form
      action={formAction}
      noValidate
      className="flex flex-col gap-3 rounded-2xl bg-slate-900 p-6"
    >
      <Field label={t("email")}>
        <Input name="email" type="email" defaultValue="" disabled={false} />
      </Field>
      <Field label={t("password")}>
        <Input name="password" type="password" defaultValue="" disabled={false} />
      </Field>
      {state.error ? <p className="text-sm text-red-300">{state.error}</p> : null}
      <Button type="submit" variant="primary" disabled={pending} onClick={null}>
        {t("submitLogin")}
      </Button>
    </form>
  );
}
