"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import type { ZodType } from "zod";
import { useRouter } from "../../../i18n/navigation";
import { postBffJson } from "../../../lib/http/post-bff-json";
import type { AuthFormState } from "../../../models/auth-form-state";

export function useAuthForm<T>(path: string, schema: ZodType<T>, redirectTo: string) {
  const t = useTranslations();
  const router = useRouter();
  const initialState: AuthFormState = { error: null };

  return useActionState(
    async (_previous: AuthFormState, formData: FormData): Promise<AuthFormState> => {
      const parsed = schema.safeParse(Object.fromEntries(formData));
      if (!parsed.success) return { error: t("invalidInput") };

      const result = await postBffJson(path, parsed.data);
      if (!result.ok) return { error: result.error === null ? t("apiDown") : result.error };

      router.push(redirectTo);
      router.refresh();
      return { error: null };
    },
    initialState,
  );
}
