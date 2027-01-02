"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@darsikhoon/frontend-shared/i18n/navigation";
import { Button } from "@darsikhoon/ui/button/button";

export function LocaleSwitcher() {
  const locale = useLocale();
  const t = useTranslations();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <Button
      type="button"
      variant="secondary"
      disabled={false}
      onClick={() => router.replace(pathname, { locale: locale === "fa" ? "en" : "fa" })}
    >
      {locale === "fa" ? t("localeEn") : t("localeFa")}
    </Button>
  );
}
