import { io } from "next/cache";
import { getTranslations } from "next-intl/server";
import { RegisterForm } from "@/features/user/components/register-form";
import { loadCountries } from "@/features/user/location-queries";

export async function RegisterPanel() {
  await io();
  const t = await getTranslations();
  const countries = await loadCountries();
  if (countries === null) return <p>{t("apiDown")}</p>;
  return <RegisterForm countries={countries} />;
}

export function RegisterPanelSkeleton() {
  return <div className="h-96 max-w-md animate-pulse rounded-2xl bg-white" />;
}
