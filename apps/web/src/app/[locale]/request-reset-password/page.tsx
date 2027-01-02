import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { RequestResetForm } from "@/features/user/components/request-reset-form";

async function RequestResetHeading() {
  const t = await getTranslations();
  return <h1 className="mb-6 text-3xl font-semibold">{t("requestResetTitle")}</h1>;
}

export default function RequestResetPasswordPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <Suspense fallback={null}>
        <RequestResetHeading />
      </Suspense>
      <RequestResetForm />
    </main>
  );
}
