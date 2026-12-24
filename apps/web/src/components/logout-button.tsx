"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

export function LogoutButton() {
  const t = useTranslations();
  const router = useRouter();

  return (
    <button
      type="button"
      className="rounded-full border border-stone-300 px-4 py-2"
      onClick={async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        router.push("/");
        router.refresh();
      }}
    >
      {t("navLogout")}
    </button>
  );
}
