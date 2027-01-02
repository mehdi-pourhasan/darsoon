"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { BFF_RESEND_CONFIRMATION_PATH } from "@/constants/routes";
import { postBffJson } from "@darsikhoon/frontend-shared/lib/http/post-bff-json";
import { Button } from "@darsikhoon/ui/button/button";

export function ResendConfirmationButton() {
  const t = useTranslations();
  const [message, setMessage] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-2">
      <Button
        type="button"
        variant="primary"
        disabled={false}
        onClick={() => {
          void postBffJson(BFF_RESEND_CONFIRMATION_PATH, {}).then((result) => {
            setMessage(result.ok ? t("confirmationResent") : t("apiDown"));
          });
        }}
      >
        {t("resendConfirmation")}
      </Button>
      {message === null ? null : <p className="text-sm">{message}</p>}
    </div>
  );
}
