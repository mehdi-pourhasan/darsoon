"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { BFF_REQUEST_RESET_PATH } from "@/constants/routes";
import { postBffJson } from "@darsikhoon/frontend-shared/lib/http/post-bff-json";
import { readFormBody } from "@darsikhoon/frontend-shared/utils/read-form-body";
import type { AuthFormState } from "@darsikhoon/frontend-shared/models/auth-form-state";

export function RequestResetForm() {
  const t = useTranslations();
  const [state, formAction, pending] = useActionState(
    async (_previous: AuthFormState, formData: FormData): Promise<AuthFormState> => {
      const result = await postBffJson(BFF_REQUEST_RESET_PATH, readFormBody(formData));
      if (!result.ok) return { error: result.error === null ? t("apiDown") : result.error };
      return { error: t("resetEmailSent") };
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
        {t("email")}
        <input name="email" type="email" className="rounded-lg border border-stone-300 px-3 py-2" />
      </label>
      {state.error ? <p className="text-sm">{state.error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-teal-800 px-4 py-2 text-white disabled:opacity-60"
      >
        {t("submitResetRequest")}
      </button>
    </form>
  );
}
