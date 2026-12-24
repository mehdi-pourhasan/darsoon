"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

export function AdminLogoutButton() {
  const t = useTranslations();
  const router = useRouter();

  return (
    <button
      type="button"
      className="rounded-full border border-slate-600 px-4 py-2"
      onClick={async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        router.push("/login");
        router.refresh();
      }}
    >
      {t("logout")}
    </button>
  );
}
