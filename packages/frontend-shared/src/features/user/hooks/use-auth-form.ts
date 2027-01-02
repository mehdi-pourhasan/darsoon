"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "../../../i18n/navigation";
import { postBffJson } from "../../../lib/http/post-bff-json";
import { readFormBody } from "../../../utils/read-form-body";
import type { AuthFormState } from "../../../models/auth-form-state";

export function useAuthForm(path: string, redirectTo: string) {
  const t = useTranslations();
  const router = useRouter();
  const initialState: AuthFormState = { error: null };

  return useActionState(
    async (_previous: AuthFormState, formData: FormData): Promise<AuthFormState> => {
      const result = await postBffJson(path, readFormBody(formData));
      if (!result.ok) return { error: result.error === null ? t("apiDown") : result.error };

      router.push(redirectTo);
      router.refresh();
      return { error: null };
    },
    initialState,
  );
}
