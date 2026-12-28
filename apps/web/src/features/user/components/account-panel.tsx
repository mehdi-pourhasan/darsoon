import { getTranslations } from "next-intl/server";
import { LogoutButton } from "@/features/user/components/logout-button";
import { loadCurrentUser } from "@/features/user/user-queries";
import { CurrentUserLoadStatus } from "@darsikhoon/frontend-shared/models/current-user-load-status";

export async function AccountPanel() {
  const t = await getTranslations();
  const load = await loadCurrentUser();

  if (load.status === CurrentUserLoadStatus.Unavailable) return <p>{t("apiDown")}</p>;
  if (load.status === CurrentUserLoadStatus.Anonymous) return <p>{t("accountEmpty")}</p>;

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <p>{load.user.displayName}</p>
      <p>{load.user.email}</p>
      <p>{load.user.roles.join(", ")}</p>
      <div className="mt-4">
        <LogoutButton />
      </div>
    </div>
  );
}

export function AccountPanelSkeleton() {
  return <div className="h-32 animate-pulse rounded-2xl bg-white" />;
}
