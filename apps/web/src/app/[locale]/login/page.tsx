import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { LoginForm } from "@/features/user/components/login-form";

async function LoginHeading() {
  const t = await getTranslations();
  return <h1 className="mb-6 text-3xl font-semibold">{t("loginTitle")}</h1>;
}

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <Suspense fallback={null}>
        <LoginHeading />
      </Suspense>
      <LoginForm />
    </main>
  );
}
