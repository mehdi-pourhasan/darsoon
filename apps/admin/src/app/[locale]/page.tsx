import { cookies } from "next/headers";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { ADMIN_SESSION_COOKIE, apiBaseUrl, decodeSession } from "@/lib/session";
import { AdminLogoutButton } from "@/components/admin-logout-button";
import { TutorReviewList } from "@/components/tutor-review-list";

export const instant = false;

type CurrentUser = {
  email: string;
  displayName: string;
  roles: string[];
};

async function loadAdmin(): Promise<CurrentUser | null | "down"> {
  const cookieStore = await cookies();
  const encoded = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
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

export default async function AdminHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const user = await loadAdmin();

  if (user === "down") {
    return (
      <main className="mx-auto max-w-5xl px-4 py-16">
        <h1 className="text-3xl font-semibold">{t("dashboardTitle")}</h1>
        <p className="mt-4">{t("apiDown")}</p>
      </main>
    );
  }

  if (!user || !user.roles.includes("Admin")) {
    redirect({ href: "/login", locale });
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-semibold">{t("dashboardTitle")}</h1>
        <AdminLogoutButton />
      </div>
      <p className="mb-6 text-slate-300">{t("dashboardBody")}</p>
      <TutorReviewList emptyLabel={t("emptyTutors")} />
    </main>
  );
}
