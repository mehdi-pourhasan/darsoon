import { io } from "next/cache";
import { getTranslations } from "next-intl/server";
import { ProfileForm } from "@/features/user/components/profile-form";
import { loadAccountProfile } from "@/features/user/account-queries";
import { loadCountries } from "@/features/user/location-queries";
import { loadCurrentUser } from "@/features/user/user-queries";
import { CurrentUserLoadStatus } from "@darsikhoon/frontend-shared/models/current-user-load-status";

export async function EditProfilePanel() {
  await io();
  const t = await getTranslations();
  const load = await loadCurrentUser();
  if (load.status === CurrentUserLoadStatus.Unavailable) return <p>{t("apiDown")}</p>;
  if (load.status === CurrentUserLoadStatus.Anonymous) return <p>{t("accountEmpty")}</p>;
  if (!load.user.emailConfirmed) return <p>{t("confirmEmailNotice")}</p>;

  const [profile, countries] = await Promise.all([loadAccountProfile(), loadCountries()]);
  if (profile === null || countries === null) return <p>{t("apiDown")}</p>;
  return <ProfileForm profile={profile} countries={countries} />;
}

export function EditProfilePanelSkeleton() {
  return <div className="h-96 max-w-md animate-pulse rounded-2xl bg-white" />;
}
