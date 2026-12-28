"use client";

import { useTranslations } from "next-intl";
import { BFF_LOGOUT_PATH } from "@darsikhoon/frontend-shared/constants/routes/bff-logout-path";
import { HOME_PATH } from "@/constants/routes/home-path";
import { useRouter } from "@darsikhoon/frontend-shared/i18n/navigation";
import { postBffJson } from "@darsikhoon/frontend-shared/lib/http/post-bff-json";

export function LogoutButton() {
  const t = useTranslations();
  const router = useRouter();

  return (
    <button
      type="button"
      className="rounded-full border border-stone-300 px-4 py-2"
      onClick={async () => {
        await postBffJson(BFF_LOGOUT_PATH, {});
        router.push(HOME_PATH);
        router.refresh();
      }}
    >
      {t("navLogout")}
    </button>
  );
}
