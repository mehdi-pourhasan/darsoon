"use client";

import { useTranslations } from "next-intl";
import { BFF_LOGOUT_PATH } from "@darsikhoon/frontend-shared/constants/routes/bff-logout-path";
import { LOGIN_PATH } from "@darsikhoon/frontend-shared/constants/routes/login-path";
import { useRouter } from "@darsikhoon/frontend-shared/i18n/navigation";
import { postBffJson } from "@darsikhoon/frontend-shared/lib/http/post-bff-json";

export function AdminLogoutButton() {
  const t = useTranslations();
  const router = useRouter();

  return (
    <button
      type="button"
      className="rounded-full border border-slate-600 px-4 py-2"
      onClick={async () => {
        await postBffJson(BFF_LOGOUT_PATH, {});
        router.push(LOGIN_PATH);
        router.refresh();
      }}
    >
      {t("logout")}
    </button>
  );
}
