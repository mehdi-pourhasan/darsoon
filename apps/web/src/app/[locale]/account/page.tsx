import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { AccountPanel, AccountPanelSkeleton } from "@/features/user/components/account-panel";

async function AccountHeading() {
  const t = await getTranslations();
  return <h1 className="mb-6 text-3xl font-semibold">{t("accountTitle")}</h1>;
}

export default function AccountPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <Suspense fallback={null}>
        <AccountHeading />
      </Suspense>
      <Suspense fallback={<AccountPanelSkeleton />}>
        <AccountPanel />
      </Suspense>
    </main>
  );
}
