import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./locale-switcher";

export async function SiteHeader() {
  const t = await getTranslations();

  return (
    <header className="border-b border-stone-200 bg-white/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="text-lg font-semibold text-teal-800">
          {t("brand")}
        </Link>
        <nav className="flex flex-wrap items-center gap-3 text-sm">
          <Link href="/">{t("navHome")}</Link>
          <Link href="/tutors">{t("navTutors")}</Link>
          <Link href="/workshops">{t("navWorkshops")}</Link>
          <Link href="/login">{t("navLogin")}</Link>
          <Link href="/register">{t("navRegister")}</Link>
          <Link href="/account">{t("navAccount")}</Link>
          <LocaleSwitcher />
        </nav>
      </div>
    </header>
  );
}
