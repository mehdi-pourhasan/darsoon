import { getTranslations } from "next-intl/server";
import { ACCOUNT_PATH } from "@/constants/routes/account-path";
import { HOME_PATH } from "@/constants/routes/home-path";
import { LOGIN_PATH } from "@darsikhoon/frontend-shared/constants/routes/login-path";
import { REGISTER_PATH } from "@/constants/routes/register-path";
import { TUTORS_PATH } from "@/constants/routes/tutors-path";
import { WORKSHOPS_PATH } from "@/constants/routes/workshops-path";
import { Link } from "@darsikhoon/frontend-shared/i18n/navigation";
import { LocaleSwitcher } from "./locale-switcher";

export async function SiteHeader() {
  const t = await getTranslations();

  return (
    <header className="border-b border-stone-200 bg-white/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
        <Link href={HOME_PATH} className="text-lg font-semibold text-teal-800">
          {t("brand")}
        </Link>
        <nav className="flex flex-wrap items-center gap-3 text-sm">
          <Link href={HOME_PATH}>{t("navHome")}</Link>
          <Link href={TUTORS_PATH}>{t("navTutors")}</Link>
          <Link href={WORKSHOPS_PATH}>{t("navWorkshops")}</Link>
          <Link href={LOGIN_PATH}>{t("navLogin")}</Link>
          <Link href={REGISTER_PATH}>{t("navRegister")}</Link>
          <Link href={ACCOUNT_PATH}>{t("navAccount")}</Link>
          <LocaleSwitcher />
        </nav>
      </div>
    </header>
  );
}
