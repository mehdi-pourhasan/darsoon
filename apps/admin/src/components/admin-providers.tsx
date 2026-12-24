"use client";

import { Refine } from "@refinedev/core";
import dataProvider from "@refinedev/simple-rest";
import routerProvider from "@refinedev/nextjs-router";

export function AdminProviders({ children }: { children: React.ReactNode }) {
  return (
    <Refine
      routerProvider={routerProvider}
      dataProvider={dataProvider("/api/admin")}
      resources={[{ name: "tutors", list: "/" }]}
      options={{ syncWithLocation: true, warnWhenUnsavedChanges: false }}
    >
      {children}
    </Refine>
  );
}
