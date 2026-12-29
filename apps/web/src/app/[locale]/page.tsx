import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

async function HomeContent() {
  const t = await getTranslations();

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-16">
      <p className="text-sm text-teal-800">{t("tagline")}</p>
      <h1 className="text-4xl font-semibold">{t("heroTitle")}</h1>
      <p className="max-w-2xl text-lg leading-8 text-stone-700">{t("heroBody")}</p>
    </main>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <HomeContent />
    </Suspense>
  );
}
