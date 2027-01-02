"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { BFF_REQUEST_RESET_PATH } from "@/constants/routes";
import { postBffJson } from "@darsikhoon/frontend-shared/lib/http/post-bff-json";
import { readFormBody } from "@darsikhoon/frontend-shared/utils/read-form-body";
import { Button } from "@darsikhoon/ui/button/button";
import { Field } from "@darsikhoon/ui/field/field";
import { Input } from "@darsikhoon/ui/input/input";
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
      <Field label={t("email")}>
        <Input name="email" type="email" defaultValue="" disabled={false} />
      </Field>
      {state.error ? <p className="text-sm">{state.error}</p> : null}
      <Button type="submit" variant="primary" disabled={pending} onClick={null}>
        {t("submitResetRequest")}
      </Button>
    </form>
  );
}
