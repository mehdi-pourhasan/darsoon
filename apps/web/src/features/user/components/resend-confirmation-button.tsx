"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { BFF_RESEND_CONFIRMATION_PATH } from "@/constants/routes";
import { postBffJson } from "@darsikhoon/frontend-shared/lib/http/post-bff-json";

export function ResendConfirmationButton() {
  const t = useTranslations();
  const [message, setMessage] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        className="rounded-full bg-teal-800 px-4 py-2 text-white"
        onClick={async () => {
          const result = await postBffJson(BFF_RESEND_CONFIRMATION_PATH, {});
          setMessage(result.ok ? t("confirmationResent") : t("apiDown"));
        }}
      >
        {t("resendConfirmation")}
      </button>
      {message === null ? null : <p className="text-sm">{message}</p>}
    </div>
  );
}
