import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { AdminLoginForm } from "@/features/user/components/admin-login-form";

async function LoginHeading() {
  const t = await getTranslations();
  return <h1 className="mb-6 text-3xl font-semibold">{t("loginTitle")}</h1>;
}

export default function AdminLoginPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <Suspense fallback={null}>
        <LoginHeading />
      </Suspense>
      <AdminLoginForm />
    </main>
  );
}
