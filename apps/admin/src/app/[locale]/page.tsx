import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import {
  DashboardPanel,
  DashboardPanelSkeleton,
} from "@/features/dashboard/components/dashboard-panel";

async function DashboardHeading() {
  const t = await getTranslations();
  return <h1 className="text-3xl font-semibold">{t("dashboardTitle")}</h1>;
}

export default function AdminHomePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <Suspense fallback={null}>
        <DashboardHeading />
      </Suspense>
      <Suspense fallback={<DashboardPanelSkeleton />}>
        <DashboardPanel />
      </Suspense>
    </main>
  );
}
