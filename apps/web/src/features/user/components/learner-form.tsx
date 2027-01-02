"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { ACCOUNT_STUDENTS_PATH, BFF_LEARNERS_PATH } from "@/constants/routes";
import { useRouter } from "@darsikhoon/frontend-shared/i18n/navigation";
import { postBffJson } from "@darsikhoon/frontend-shared/lib/http/post-bff-json";
import { sendBffJson } from "@darsikhoon/frontend-shared/lib/http/send-bff-json";
import { readFormBody } from "@darsikhoon/frontend-shared/utils/read-form-body";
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
      <label className="flex flex-col gap-1 text-sm">
        {t("firstName")}
        <input
          name="firstName"
          defaultValue={learner === null ? "" : learner.firstName}
          className="rounded-lg border border-stone-300 px-3 py-2"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {t("lastName")}
        <input
          name="lastName"
          defaultValue={learner === null ? "" : learner.lastName}
          className="rounded-lg border border-stone-300 px-3 py-2"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {t("birthDate")}
        <input
          name="birthDate"
          type="date"
          defaultValue={learner === null ? "" : learner.birthDate}
          className="rounded-lg border border-stone-300 px-3 py-2"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {t("phone")}
        <input
          name="phone"
          defaultValue={learner === null ? "" : learner.phone}
          className="rounded-lg border border-stone-300 px-3 py-2"
        />
      </label>
      {state.error ? <p className="text-sm text-red-700">{state.error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-teal-800 px-4 py-2 text-white disabled:opacity-60"
      >
        {t("submitLearner")}
      </button>
    </form>
  );
}
