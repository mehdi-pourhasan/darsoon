import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function WorkshopsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="mb-4 text-3xl font-semibold">{t("navWorkshops")}</h1>
      <p className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-stone-600">
        {t("emptyWorkshops")}
      </p>
    </main>
  );
}
