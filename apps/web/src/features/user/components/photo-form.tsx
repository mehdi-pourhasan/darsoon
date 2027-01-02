"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ACCOUNT_PATH, BFF_PHOTO_PATH } from "@/constants/routes";
import { useRouter } from "@darsikhoon/frontend-shared/i18n/navigation";
import { parseJsonText } from "@darsikhoon/frontend-shared/utils/parse-json-text";
import { readApiError } from "@darsikhoon/frontend-shared/utils/read-api-error";
import { Button } from "@darsikhoon/ui/button/button";
import { Field } from "@darsikhoon/ui/field/field";
import { FileInput } from "@darsikhoon/ui/file-input/file-input";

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
      <Field label={t("profilePhoto")}>
        <FileInput name="file" accept="image/jpeg,image/png,image/webp" disabled={false} />
      </Field>
      {error === null ? null : <p className="text-sm text-red-700">{error}</p>}
      <Button type="submit" variant="primary" disabled={false} onClick={null}>
        {t("submitPhoto")}
      </Button>
    </form>
  );
}
