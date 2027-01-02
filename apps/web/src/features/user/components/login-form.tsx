"use client";

import { useTranslations } from "next-intl";
import { ACCOUNT_PATH, REQUEST_RESET_PASSWORD_PATH } from "@/constants/routes";
import { BFF_LOGIN_PATH } from "@darsikhoon/frontend-shared/constants/routes";
import { Link } from "@darsikhoon/frontend-shared/i18n/navigation";
import { useAuthForm } from "@darsikhoon/frontend-shared/features/user/hooks/use-auth-form";

export function LoginForm() {
  const t = useTranslations();
  const [state, formAction, pending] = useAuthForm(BFF_LOGIN_PATH, ACCOUNT_PATH);

  return (
    <form
      action={formAction}
      noValidate
      className="flex max-w-md flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm"
    >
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
      {state.error ? <p className="text-sm text-red-700">{state.error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-teal-800 px-4 py-2 text-white disabled:opacity-60"
      >
        {t("submitLogin")}
      </button>
      <Link href={REQUEST_RESET_PASSWORD_PATH} className="text-sm text-teal-800">
        {t("forgotPassword")}
      </Link>
    </form>
  );
}
