"use client";

import { useTranslations } from "next-intl";
import { ACCOUNT_STUDENTS_PATH, BFF_LEARNERS_PATH } from "@/constants/routes";
import { useRouter } from "@darsikhoon/frontend-shared/i18n/navigation";
import type { LearnerFormProps } from "@/models/learner-form";

export function DeleteLearnerButton({ learner }: LearnerFormProps) {
  const t = useTranslations();
  const router = useRouter();
  if (learner === null) return null;

  return (
    <button
      type="button"
      className="rounded-full border border-stone-300 px-4 py-2"
      onClick={async () => {
        await fetch(`${BFF_LEARNERS_PATH}/${learner.id}`, { method: "DELETE" });
        router.push(ACCOUNT_STUDENTS_PATH);
        router.refresh();
      }}
    >
      {t("deleteLearner")}
    </button>
  );
}
