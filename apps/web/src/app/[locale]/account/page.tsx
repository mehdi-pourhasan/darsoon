import { Suspense } from "react";
import { cookies } from "next/headers";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { WEB_SESSION_COOKIE, apiBaseUrl, decodeSession } from "@/lib/session";
import { LogoutButton } from "@/components/logout-button";

export const instant = false;

type CurrentUser = {
  email: string;
  displayName: string;
  roles: string[];
};

async function loadUser(): Promise<CurrentUser | null | "down"> {
  const cookieStore = await cookies();
  const encoded = cookieStore.get(WEB_SESSION_COOKIE)?.value;
  const session = encoded ? decodeSession(encoded) : null;
  if (!session) return null;

  try {
    const response = await fetch(`${apiBaseUrl()}/api/auth/me`, {
      headers: { cookie: session },
      cache: "no-store",
    });
    if (!response.ok) return null;
    return (await response.json()) as CurrentUser;
  } catch {
    return "down";
  }
}

async function AccountPanel() {
  const t = await getTranslations();
  const user = await loadUser();

  if (user === "down") return <p>{t("apiDown")}</p>;
  if (user === null) return <p>{t("accountEmpty")}</p>;

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <p>{user.displayName}</p>
      <p>{user.email}</p>
      <p>{user.roles.join(", ")}</p>
      <div className="mt-4">
        <LogoutButton />
      </div>
    </div>
  );
}

export default async function AccountPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="mb-6 text-3xl font-semibold">{t("accountTitle")}</h1>
      <Suspense fallback={<p>{t("accountEmpty")}</p>}>
        <AccountPanel />
      </Suspense>
    </main>
  );
}
