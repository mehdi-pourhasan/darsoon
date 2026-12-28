"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@darsikhoon/frontend-shared/i18n/navigation";

export function LocaleSwitcher() {
  const locale = useLocale();
  const t = useTranslations();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <button
      type="button"
      className="rounded-full border border-stone-300 px-3 py-1"
      onClick={() => router.replace(pathname, { locale: locale === "fa" ? "en" : "fa" })}
    >
      {locale === "fa" ? t("localeEn") : t("localeFa")}
    </button>
  );
}
