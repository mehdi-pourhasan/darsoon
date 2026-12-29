"use client";

import { useTranslations } from "next-intl";
import { BFF_LOGIN_PATH } from "@darsikhoon/frontend-shared/constants/routes/bff-login-path";
import { DASHBOARD_PATH } from "@/constants/routes/dashboard-path";
import { useAuthForm } from "@darsikhoon/frontend-shared/features/user/hooks/use-auth-form";
import { loginSchema } from "@darsikhoon/frontend-shared/models/login";

export function AdminLoginForm() {
  const t = useTranslations();
  const [state, formAction, pending] = useAuthForm(BFF_LOGIN_PATH, loginSchema, DASHBOARD_PATH);

  return (
    <form action={formAction} className="flex flex-col gap-3 rounded-2xl bg-slate-900 p-6">
      <label className="flex flex-col gap-1 text-sm">
        {t("email")}
        <input
          name="email"
          type="email"
          required
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {t("password")}
        <input
          name="password"
          type="password"
          required
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
        />
      </label>
      {state.error ? <p className="text-sm text-red-300">{state.error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-teal-600 px-4 py-2 disabled:opacity-60"
      >
        {t("submitLogin")}
      </button>
    </form>
  );
}
