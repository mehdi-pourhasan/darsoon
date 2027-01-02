import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import {
  ChangePasswordPanel,
  ChangePasswordPanelSkeleton,
} from "@/features/user/components/change-password-panel";

async function ChangePasswordHeading() {
  const t = await getTranslations();
  return <h1 className="mb-6 text-3xl font-semibold">{t("changePassword")}</h1>;
}

export default function ChangePasswordPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <Suspense fallback={null}>
        <ChangePasswordHeading />
      </Suspense>
      <Suspense fallback={<ChangePasswordPanelSkeleton />}>
        <ChangePasswordPanel />
      </Suspense>
    </main>
  );
}
