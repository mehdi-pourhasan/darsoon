import { io } from "next/cache";
import { getTranslations } from "next-intl/server";
import { LOGIN_PATH } from "@darsikhoon/frontend-shared/constants/routes";
import { API_AUTH_CONFIRM_EMAIL_PATH } from "@/constants/api";
import { requestApi } from "@darsikhoon/frontend-shared/lib/http/request-api";
import { Link } from "@darsikhoon/frontend-shared/i18n/navigation";
import type { ConfirmEmailPanelProps } from "@/models/confirm-email-panel";

export async function ConfirmEmailPanel({ userId, token }: ConfirmEmailPanelProps) {
  await io();
  const t = await getTranslations();
  if (userId === null || token === null) return <p>{t("confirmEmailInvalid")}</p>;

  const result = await requestApi({
    path: API_AUTH_CONFIRM_EMAIL_PATH,
    method: "POST",
    body: JSON.stringify({ userId, token }),
    cookie: null,
    contentType: null,
    search: null,
  });

  const confirmed = result.ok && result.status >= 200 && result.status < 300;

  return (
    <div className="flex max-w-md flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm">
      <p>{confirmed ? t("confirmEmailSuccess") : t("confirmEmailInvalid")}</p>
      <Link href={LOGIN_PATH}>{t("navLogin")}</Link>
    </div>
  );
}

export function ConfirmEmailPanelSkeleton() {
  return <div className="h-32 max-w-md animate-pulse rounded-2xl bg-white" />;
}
