"use client";

import { FormEvent, useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

type Mode = "login" | "register";

export function AuthForm({ mode }: { mode: Mode }) {
  const t = useTranslations();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    const form = new FormData(event.currentTarget);
    const payload =
      mode === "register"
        ? {
            email: String(form.get("email") ?? ""),
            password: String(form.get("password") ?? ""),
            displayName: String(form.get("displayName") ?? ""),
            role: String(form.get("role") ?? "Payer"),
          }
        : {
            email: String(form.get("email") ?? ""),
            password: String(form.get("password") ?? ""),
          };

    const response = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setPending(false);
    if (!response.ok) {
      const body = (await response.json().catch(() => null)) as { error?: string } | null;
      setError(body?.error ?? t("apiDown"));
      return;
    }

    router.push("/account");
    router.refresh();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex max-w-md flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm"
    >
      {mode === "register" ? (
        <label className="flex flex-col gap-1 text-sm">
          {t("displayName")}
          <input
            name="displayName"
            required
            className="rounded-lg border border-stone-300 px-3 py-2"
          />
        </label>
      ) : null}
      <label className="flex flex-col gap-1 text-sm">
        {t("email")}
        <input
          name="email"
          type="email"
          required
          className="rounded-lg border border-stone-300 px-3 py-2"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        {t("password")}
        <input
          name="password"
          type="password"
          required
          minLength={8}
          className="rounded-lg border border-stone-300 px-3 py-2"
        />
      </label>
      {mode === "register" ? (
        <label className="flex flex-col gap-1 text-sm">
          {t("role")}
          <select name="role" className="rounded-lg border border-stone-300 px-3 py-2">
            <option value="Payer">{t("rolePayer")}</option>
            <option value="Tutor">{t("roleTutor")}</option>
          </select>
        </label>
      ) : null}
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-teal-800 px-4 py-2 text-white disabled:opacity-60"
      >
        {mode === "register" ? t("submitRegister") : t("submitLogin")}
      </button>
    </form>
  );
}
