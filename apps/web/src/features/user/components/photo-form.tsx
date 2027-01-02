"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ACCOUNT_PATH, BFF_PHOTO_PATH } from "@/constants/routes";
import { useRouter } from "@darsikhoon/frontend-shared/i18n/navigation";
import { parseJsonText } from "@darsikhoon/frontend-shared/utils/parse-json-text";
import { readApiError } from "@darsikhoon/frontend-shared/utils/read-api-error";

export function PhotoForm() {
  const t = useTranslations();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      noValidate
      className="flex max-w-md flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm"
      onSubmit={async (event) => {
        event.preventDefault();
        const response = await fetch(BFF_PHOTO_PATH, {
          method: "POST",
          body: new FormData(event.currentTarget),
        });
        if (!response.ok) {
          const apiError = readApiError(parseJsonText(await response.text()));
          setError(apiError === null ? t("apiDown") : apiError);
          return;
        }
        router.push(ACCOUNT_PATH);
        router.refresh();
      }}
    >
      <label className="flex flex-col gap-1 text-sm">
        {t("profilePhoto")}
        <input name="file" type="file" accept="image/jpeg,image/png,image/webp" />
      </label>
      {error === null ? null : <p className="text-sm text-red-700">{error}</p>}
      <button type="submit" className="rounded-full bg-teal-800 px-4 py-2 text-white">
        {t("submitPhoto")}
      </button>
    </form>
  );
}
