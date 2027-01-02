import { io } from "next/cache";
import { getTranslations } from "next-intl/server";
import { DeleteLearnerButton } from "@/features/user/components/delete-learner-button";
import { LearnerForm } from "@/features/user/components/learner-form";
import { loadLearner } from "@/features/user/learner-queries";
import { loadCurrentUser } from "@/features/user/user-queries";
import { CurrentUserLoadStatus } from "@darsikhoon/frontend-shared/models/current-user-load-status";
import type { StudentDetailPanelProps } from "@/models/student-detail-panel";

export async function StudentDetailPanel({ learnerId }: StudentDetailPanelProps) {
  await io();
  const t = await getTranslations();
  const load = await loadCurrentUser();
  if (load.status === CurrentUserLoadStatus.Unavailable) return <p>{t("apiDown")}</p>;
  if (load.status === CurrentUserLoadStatus.Anonymous) return <p>{t("accountEmpty")}</p>;
  if (!load.user.emailConfirmed) return <p>{t("confirmEmailNotice")}</p>;

  const learner = await loadLearner(learnerId);
  if (learner === null) return <p>{t("studentMissing")}</p>;

  return (
    <div className="flex flex-col gap-4">
      <LearnerForm learner={learner} />
      <DeleteLearnerButton learner={learner} />
    </div>
  );
}

export function StudentDetailPanelSkeleton() {
  return <div className="h-64 max-w-md animate-pulse rounded-2xl bg-white" />;
}
