import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { SetNewPasswordPanel } from "@/features/user/components/set-new-password-panel";
import type { ResetPasswordSearchParams } from "@/models/page-search-params";
import { readSearchParam } from "@/utils/read-search-param";

async function SetNewPasswordHeading() {
  const t = await getTranslations();
  return <h1 className="mb-6 text-3xl font-semibold">{t("setNewPasswordTitle")}</h1>;
}

export default function SetNewPasswordPage({
  searchParams,
}: {
  searchParams: Promise<ResetPasswordSearchParams>;
}) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <Suspense fallback={null}>
        <SetNewPasswordHeading />
      </Suspense>
      <Suspense fallback={null}>
        {searchParams.then((params) => (
          <SetNewPasswordPanel
            email={readSearchParam(params.email)}
            token={readSearchParam(params.token)}
          />
        ))}
      </Suspense>
    </main>
  );
}
