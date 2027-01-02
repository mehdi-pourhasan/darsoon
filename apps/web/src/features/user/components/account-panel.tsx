import Image from "next/image";
import { io } from "next/cache";
import { getTranslations } from "next-intl/server";
import {
  ACCOUNT_CHANGE_PASSWORD_PATH,
  ACCOUNT_CHANGE_PROFILE_PICTURE_PATH,
  ACCOUNT_EDIT_PROFILE_PATH,
  ACCOUNT_STUDENTS_PATH,
  BFF_PHOTO_PATH,
} from "@/constants/routes";
import { LogoutButton } from "@/features/user/components/logout-button";
import { ResendConfirmationButton } from "@/features/user/components/resend-confirmation-button";
import { loadAccountProfile } from "@/features/user/account-queries";
import { loadCurrentUser } from "@/features/user/user-queries";
import { Link } from "@darsikhoon/frontend-shared/i18n/navigation";
import { CurrentUserLoadStatus } from "@darsikhoon/frontend-shared/models/current-user-load-status";

export async function AccountPanel() {
  await io();
  const t = await getTranslations();
  const load = await loadCurrentUser();

  if (load.status === CurrentUserLoadStatus.Unavailable) return <p>{t("apiDown")}</p>;
  if (load.status === CurrentUserLoadStatus.Anonymous) return <p>{t("accountEmpty")}</p>;

  if (!load.user.emailConfirmed) {
    return (
      <div className="flex max-w-md flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm">
        <p>{t("confirmEmailNotice")}</p>
        <ResendConfirmationButton />
        <LogoutButton />
      </div>
    );
  }

  const profile = await loadAccountProfile();

  return (
    <div className="flex max-w-xl flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm">
      {profile !== null && profile.hasPhoto ? (
        <Image
          src={BFF_PHOTO_PATH}
          alt={profile.displayName}
          width={96}
          height={96}
          unoptimized
          className="h-24 w-24 rounded-full object-cover"
        />
      ) : null}
      <p>{load.user.displayName}</p>
      <p>{load.user.email}</p>
      {profile === null ? null : (
        <>
          <p>{profile.phone}</p>
          <p>{profile.membershipDate}</p>
        </>
      )}
      <nav className="flex flex-col gap-2 text-sm">
        <Link href={ACCOUNT_EDIT_PROFILE_PATH}>{t("editProfile")}</Link>
        <Link href={ACCOUNT_CHANGE_PROFILE_PICTURE_PATH}>{t("changePhoto")}</Link>
        <Link href={ACCOUNT_CHANGE_PASSWORD_PATH}>{t("changePassword")}</Link>
        <Link href={ACCOUNT_STUDENTS_PATH}>{t("students")}</Link>
      </nav>
      <LogoutButton />
    </div>
  );
}

export function AccountPanelSkeleton() {
  return <div className="h-32 animate-pulse rounded-2xl bg-white" />;
}
