"use client";

import { useTranslations } from "next-intl";
import { BFF_LOGOUT_PATH } from "@darsikhoon/frontend-shared/constants/routes";
import { HOME_PATH } from "@/constants/routes";
import { useRouter } from "@darsikhoon/frontend-shared/i18n/navigation";
import { postBffJson } from "@darsikhoon/frontend-shared/lib/http/post-bff-json";
import { Button } from "@darsikhoon/ui/button/button";

export function LogoutButton() {
  const t = useTranslations();
  const router = useRouter();

  return (
    <Button
      type="button"
      variant="secondary"
      disabled={false}
      onClick={() => {
        void postBffJson(BFF_LOGOUT_PATH, {}).then(() => {
          router.push(HOME_PATH);
          router.refresh();
        });
      }}
    >
      {t("navLogout")}
    </Button>
  );
}
