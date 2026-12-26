import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

async function TutorsContent() {
  const t = await getTranslations();

  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="mb-4 text-3xl font-semibold">{t("navTutors")}</h1>
      <p className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-stone-600">
        {t("emptyTutors")}
      </p>
    </main>
  );
}

export default function TutorsPage() {
  return (
    <Suspense fallback={null}>
      <TutorsContent />
    </Suspense>
  );
}
