import { io } from "next/cache";
import { getTranslations } from "next-intl/server";
import { LearnerForm } from "@/features/user/components/learner-form";
import { loadCurrentUser } from "@/features/user/user-queries";
import { CurrentUserLoadStatus } from "@darsikhoon/frontend-shared/models/current-user-load-status";

export async function AddStudentPanel() {
  await io();
  const t = await getTranslations();
  const load = await loadCurrentUser();
  if (load.status === CurrentUserLoadStatus.Unavailable) return <p>{t("apiDown")}</p>;
  if (load.status === CurrentUserLoadStatus.Anonymous) return <p>{t("accountEmpty")}</p>;
  if (!load.user.emailConfirmed) return <p>{t("confirmEmailNotice")}</p>;
  return <LearnerForm learner={null} />;
}

export function AddStudentPanelSkeleton() {
  return <div className="h-64 max-w-md animate-pulse rounded-2xl bg-white" />;
}
