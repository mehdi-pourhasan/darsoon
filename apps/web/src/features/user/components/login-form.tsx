"use client";

import { useTranslations } from "next-intl";
import { ACCOUNT_PATH, REQUEST_RESET_PASSWORD_PATH } from "@/constants/routes";
import { BFF_LOGIN_PATH } from "@darsikhoon/frontend-shared/constants/routes";
import { Link } from "@darsikhoon/frontend-shared/i18n/navigation";
import { useAuthForm } from "@darsikhoon/frontend-shared/features/user/hooks/use-auth-form";
import { Button } from "@darsikhoon/ui/button/button";
import { Field } from "@darsikhoon/ui/field/field";
import { Input } from "@darsikhoon/ui/input/input";

export function LoginForm() {
  const t = useTranslations();
  const [state, formAction, pending] = useAuthForm(BFF_LOGIN_PATH, ACCOUNT_PATH);

  return (
    <form
      action={formAction}
      noValidate
      className="flex max-w-md flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm"
    >
      <Field label={t("email")}>
        <Input name="email" type="email" defaultValue="" disabled={false} />
      </Field>
      <Field label={t("password")}>
        <Input name="password" type="password" defaultValue="" disabled={false} />
      </Field>
      {state.error ? <p className="text-sm text-red-700">{state.error}</p> : null}
      <Button type="submit" variant="primary" disabled={pending} onClick={null}>
        {t("submitLogin")}
      </Button>
      <Link href={REQUEST_RESET_PASSWORD_PATH} className="text-sm text-teal-800">
        {t("forgotPassword")}
      </Link>
    </form>
  );
}
