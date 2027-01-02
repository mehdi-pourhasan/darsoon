import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import {
  StudentDetailPanel,
  StudentDetailPanelSkeleton,
} from "@/features/user/components/student-detail-panel";
import type { StudentPageParams } from "@/models/student-page";

async function StudentDetailHeading() {
  const t = await getTranslations();
  return <h1 className="mb-6 text-3xl font-semibold">{t("studentDetail")}</h1>;
}

export default function StudentDetailPage({ params }: { params: Promise<StudentPageParams> }) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <Suspense fallback={null}>
        <StudentDetailHeading />
      </Suspense>
      <Suspense fallback={<StudentDetailPanelSkeleton />}>
        {params.then(({ userId }) => (
          <StudentDetailPanel learnerId={userId} />
        ))}
      </Suspense>
    </main>
  );
}
