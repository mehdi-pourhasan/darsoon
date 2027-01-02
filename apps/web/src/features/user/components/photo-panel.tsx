import { io } from "next/cache";
import { getTranslations } from "next-intl/server";
import { PhotoForm } from "@/features/user/components/photo-form";
import { loadCurrentUser } from "@/features/user/user-queries";
import { CurrentUserLoadStatus } from "@darsikhoon/frontend-shared/models/current-user-load-status";

export async function PhotoPanel() {
  await io();
  const t = await getTranslations();
  const load = await loadCurrentUser();
  if (load.status === CurrentUserLoadStatus.Unavailable) return <p>{t("apiDown")}</p>;
  if (load.status === CurrentUserLoadStatus.Anonymous) return <p>{t("accountEmpty")}</p>;
  if (!load.user.emailConfirmed) return <p>{t("confirmEmailNotice")}</p>;
  return <PhotoForm />;
}

export function PhotoPanelSkeleton() {
  return <div className="h-40 max-w-md animate-pulse rounded-2xl bg-white" />;
}
