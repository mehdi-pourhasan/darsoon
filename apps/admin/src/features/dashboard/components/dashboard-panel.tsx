import { getTranslations } from "next-intl/server";
import { hasLocale } from "next-intl";
import { locale as rootLocale } from "next/root-params";
import { LOGIN_PATH } from "@darsikhoon/frontend-shared/constants/routes/login-path";
import { ADMIN_ROLE } from "@/constants/roles/admin-role";
import { CurrentUserLoadStatus } from "@darsikhoon/frontend-shared/models/current-user-load-status";
import { TutorReviewList } from "@/features/dashboard/components/tutor-review-list";
import { AdminLogoutButton } from "@/features/user/components/admin-logout-button";
import { loadCurrentUser } from "@/features/user/user-queries";
import { redirect } from "@darsikhoon/frontend-shared/i18n/navigation";
import { routing } from "@darsikhoon/frontend-shared/i18n/routing";

export async function DashboardPanel() {
  const t = await getTranslations();
  const requested = await rootLocale();
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const load = await loadCurrentUser();

  if (load.status === CurrentUserLoadStatus.Unavailable) {
    return <p className="mt-4">{t("apiDown")}</p>;
  }

  if (load.status !== CurrentUserLoadStatus.Ready || !load.user.roles.includes(ADMIN_ROLE)) {
    redirect({ href: LOGIN_PATH, locale });
    return null;
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-end">
        <AdminLogoutButton />
      </div>
      <p className="mb-6 text-slate-300">{t("dashboardBody")}</p>
      <TutorReviewList emptyLabel={t("emptyTutors")} />
    </>
  );
}

export function DashboardPanelSkeleton() {
  return <div className="h-40 animate-pulse rounded-2xl bg-slate-900" />;
}
