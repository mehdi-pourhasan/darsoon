import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import {
  ConfirmEmailPanel,
  ConfirmEmailPanelSkeleton,
} from "@/features/user/components/confirm-email-panel";
import type { ConfirmEmailSearchParams } from "@/models/page-search-params";
import { readSearchParam } from "@/utils/read-search-param";

async function ConfirmEmailHeading() {
  const t = await getTranslations();
  return <h1 className="mb-6 text-3xl font-semibold">{t("confirmEmailTitle")}</h1>;
}

export default function ConfirmEmailPage({
  searchParams,
}: {
  searchParams: Promise<ConfirmEmailSearchParams>;
}) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <Suspense fallback={null}>
        <ConfirmEmailHeading />
      </Suspense>
      <Suspense fallback={<ConfirmEmailPanelSkeleton />}>
        {searchParams.then((params) => (
          <ConfirmEmailPanel
            userId={readSearchParam(params.userId)}
            token={readSearchParam(params.token)}
          />
        ))}
      </Suspense>
    </main>
  );
}
