import { Suspense } from "react";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { vazirmatn } from "@darsikhoon/frontend-shared/constants/fonts/vazirmatn";
import { AdminProviders } from "@/components/admin-providers";
import { routing } from "@darsikhoon/frontend-shared/i18n/routing";

export async function LocaleDocument({
  locale,
  children,
}: {
  locale: string;
  children: React.ReactNode;
}) {
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === routing.defaultLocale ? "rtl" : "ltr"}>
      <body className={`${vazirmatn.variable} min-h-full antialiased`}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Suspense fallback={null}>
            <AdminProviders>{children}</AdminProviders>
          </Suspense>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
