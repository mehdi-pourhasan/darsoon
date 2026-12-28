"use client";

import { useTranslations } from "next-intl";
import { ACCOUNT_PATH } from "@/constants/routes/account-path";
import { BFF_LOGIN_PATH } from "@darsikhoon/frontend-shared/constants/routes/bff-login-path";
import { useAuthForm } from "@darsikhoon/frontend-shared/features/user/hooks/use-auth-form";
import { loginSchema } from "@darsikhoon/frontend-shared/models/login";

export function LoginForm() {
  const t = useTranslations();
  const [state, formAction, pending] = useAuthForm(BFF_LOGIN_PATH, loginSchema, ACCOUNT_PATH);

  return (
    <form
      action={formAction}
      className="flex max-w-md flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm"
    >
      <label className="flex flex-col gap-1 text-sm">
        {t("email")}
        <input
          name="email"
          type="email"
          required
          className="rounded-lg border border-stone-300 px-3 py-2"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {t("password")}
        <input
          name="password"
          type="password"
          required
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
    </form>
  );
}
