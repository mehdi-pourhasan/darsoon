import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { StudentsPanel, StudentsPanelSkeleton } from "@/features/user/components/students-panel";

async function StudentsHeading() {
  const t = await getTranslations();
  return <h1 className="mb-6 text-3xl font-semibold">{t("students")}</h1>;
}

export default function StudentsPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <Suspense fallback={null}>
        <StudentsHeading />
      </Suspense>
      <Suspense fallback={<StudentsPanelSkeleton />}>
        <StudentsPanel />
      </Suspense>
    </main>
  );
}
