import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { RegisterPanel, RegisterPanelSkeleton } from "@/features/user/components/register-panel";

async function RegisterHeading() {
  const t = await getTranslations();
  return <h1 className="mb-6 text-3xl font-semibold">{t("registerTitle")}</h1>;
}

export default function RegisterPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <Suspense fallback={null}>
        <RegisterHeading />
      </Suspense>
      <Suspense fallback={<RegisterPanelSkeleton />}>
        <RegisterPanel />
      </Suspense>
    </main>
  );
}
