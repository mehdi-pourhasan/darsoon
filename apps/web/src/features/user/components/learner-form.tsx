"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { ACCOUNT_STUDENTS_PATH, BFF_LEARNERS_PATH } from "@/constants/routes";
import { useRouter } from "@darsikhoon/frontend-shared/i18n/navigation";
import { postBffJson } from "@darsikhoon/frontend-shared/lib/http/post-bff-json";
import { sendBffJson } from "@darsikhoon/frontend-shared/lib/http/send-bff-json";
import { readFormBody } from "@darsikhoon/frontend-shared/utils/read-form-body";
import { Button } from "@darsikhoon/ui/button/button";
import { Field } from "@darsikhoon/ui/field/field";
import { Input } from "@darsikhoon/ui/input/input";
import type { AuthFormState } from "@darsikhoon/frontend-shared/models/auth-form-state";
import type { LearnerFormProps } from "@/models/learner-form";

export function LearnerForm({ learner }: LearnerFormProps) {
  const t = useTranslations();
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    async (_previous: AuthFormState, formData: FormData): Promise<AuthFormState> => {
      const body = readFormBody(formData);
      const result =
        learner === null
          ? await postBffJson(BFF_LEARNERS_PATH, body)
          : await sendBffJson(`${BFF_LEARNERS_PATH}/${learner.id}`, "PUT", body);
      if (!result.ok) return { error: result.error === null ? t("apiDown") : result.error };
      router.push(ACCOUNT_STUDENTS_PATH);
      router.refresh();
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
      <Field label={t("firstName")}>
        <Input
          name="firstName"
          type="text"
          defaultValue={learner === null ? "" : learner.firstName}
          disabled={false}
        />
      </Field>
      <Field label={t("lastName")}>
        <Input
          name="lastName"
          type="text"
          defaultValue={learner === null ? "" : learner.lastName}
          disabled={false}
        />
      </Field>
      <Field label={t("birthDate")}>
        <Input
          name="birthDate"
          type="date"
          defaultValue={learner === null ? "" : learner.birthDate}
          disabled={false}
        />
      </Field>
      <Field label={t("phone")}>
        <Input
          name="phone"
          type="text"
          defaultValue={learner === null ? "" : learner.phone}
          disabled={false}
        />
      </Field>
      {state.error ? <p className="text-sm text-red-700">{state.error}</p> : null}
      <Button type="submit" variant="primary" disabled={pending} onClick={null}>
        {t("submitLearner")}
      </Button>
    </form>
  );
}
