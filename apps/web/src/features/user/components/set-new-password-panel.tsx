import { getTranslations } from "next-intl/server";
import { ResetPasswordForm } from "@/features/user/components/reset-password-form";
import type { SetNewPasswordPanelProps } from "@/models/set-new-password-panel";

export async function SetNewPasswordPanel({ email, token }: SetNewPasswordPanelProps) {
  const t = await getTranslations();
  if (email === null || token === null) return <p>{t("resetLinkInvalid")}</p>;
  return <ResetPasswordForm email={email} token={token} />;
}
