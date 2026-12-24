import { getTranslations, setRequestLocale } from "next-intl/server";
import { AuthForm } from "@/components/auth-form";

export default async function RegisterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="mb-6 text-3xl font-semibold">{t("registerTitle")}</h1>
      <AuthForm mode="register" />
    </main>
  );
}
