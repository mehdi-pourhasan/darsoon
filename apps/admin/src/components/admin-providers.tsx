"use client";

import { Refine } from "@refinedev/core";
import dataProvider from "@refinedev/simple-rest";
import routerProvider from "@refinedev/nextjs-router";
import { BFF_ADMIN_PATH } from "@/constants/routes/bff-admin-path";

export function AdminProviders({ children }: { children: React.ReactNode }) {
  return (
    <Refine
      routerProvider={routerProvider}
      dataProvider={dataProvider(BFF_ADMIN_PATH)}
      resources={[{ name: "tutors", list: "/" }]}
      options={{ syncWithLocation: true, warnWhenUnsavedChanges: false }}
    >
      {children}
    </Refine>
  );
}
