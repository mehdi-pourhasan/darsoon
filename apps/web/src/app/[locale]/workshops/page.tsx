import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

async function WorkshopsContent() {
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

export default function WorkshopsPage() {
  return (
    <Suspense fallback={null}>
      <WorkshopsContent />
    </Suspense>
  );
}
