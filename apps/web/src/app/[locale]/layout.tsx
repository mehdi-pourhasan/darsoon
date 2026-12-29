import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { getTranslations } from "next-intl/server";
import { LocaleDocument } from "@/components/locale-document";
import { routing } from "@darsikhoon/frontend-shared/i18n/routing";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await rootLocale();
  const t = await getTranslations({ locale });
  return {
    title: t("brand"),
    description: t("tagline"),
  };
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  return params.then(({ locale }) => <LocaleDocument locale={locale}>{children}</LocaleDocument>);
}
