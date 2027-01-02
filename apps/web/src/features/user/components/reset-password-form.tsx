"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { LOGIN_PATH } from "@darsikhoon/frontend-shared/constants/routes";
import { BFF_RESET_PASSWORD_PATH } from "@/constants/routes";
import { useRouter } from "@darsikhoon/frontend-shared/i18n/navigation";
import { postBffJson } from "@darsikhoon/frontend-shared/lib/http/post-bff-json";
import { readFormString } from "@darsikhoon/frontend-shared/utils/read-form-string";
import type { AuthFormState } from "@darsikhoon/frontend-shared/models/auth-form-state";
import type { ResetPasswordFormProps } from "@/models/reset-password-form";

export function ResetPasswordForm({ email, token }: ResetPasswordFormProps) {
  const t = useTranslations();
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    async (_previous: AuthFormState, formData: FormData): Promise<AuthFormState> => {
      const result = await postBffJson(BFF_RESET_PASSWORD_PATH, {
        email,
        token,
        newPassword: readFormString(formData, "newPassword"),
      });
      if (!result.ok) return { error: result.error === null ? t("apiDown") : result.error };
      router.push(LOGIN_PATH);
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
        {t("newPassword")}
        <input
          name="newPassword"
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
        {t("submitNewPassword")}
      </button>
    </form>
  );
}
