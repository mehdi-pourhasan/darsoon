import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import {
  AddStudentPanel,
  AddStudentPanelSkeleton,
} from "@/features/user/components/add-student-panel";

async function AddStudentHeading() {
  const t = await getTranslations();
  return <h1 className="mb-6 text-3xl font-semibold">{t("addStudent")}</h1>;
}

export default function AddStudentPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <Suspense fallback={null}>
        <AddStudentHeading />
      </Suspense>
      <Suspense fallback={<AddStudentPanelSkeleton />}>
        <AddStudentPanel />
      </Suspense>
    </main>
  );
}
