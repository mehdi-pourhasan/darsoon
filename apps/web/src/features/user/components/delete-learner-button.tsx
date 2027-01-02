"use client";

import { useTranslations } from "next-intl";
import { ACCOUNT_STUDENTS_PATH, BFF_LEARNERS_PATH } from "@/constants/routes";
import { useRouter } from "@darsikhoon/frontend-shared/i18n/navigation";
import { Button } from "@darsikhoon/ui/button/button";
import type { LearnerFormProps } from "@/models/learner-form";

export function DeleteLearnerButton({ learner }: LearnerFormProps) {
  const t = useTranslations();
  const router = useRouter();
  if (learner === null) return null;

  return (
    <Button
      type="button"
      variant="secondary"
      disabled={false}
      onClick={() => {
        void fetch(`${BFF_LEARNERS_PATH}/${learner.id}`, { method: "DELETE" }).then(() => {
          router.push(ACCOUNT_STUDENTS_PATH);
          router.refresh();
        });
      }}
    >
      {t("deleteLearner")}
    </Button>
  );
}
