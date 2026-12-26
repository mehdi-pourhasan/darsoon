"use client";

import { useList } from "@refinedev/core";

export function TutorReviewList({ emptyLabel }: { emptyLabel: string }) {
  const { result } = useList({ resource: "tutors" });
  const rows = result === undefined ? [] : result.data;

  if (rows.length === 0) {
    return <p className="rounded-2xl border border-dashed border-slate-700 p-8">{emptyLabel}</p>;
  }

  return (
    <ul className="rounded-2xl bg-slate-900 p-6">
      {rows.map((row) => (
        <li key={String(row.id)}>{String(row.id)}</li>
      ))}
    </ul>
  );
}

export function TutorReviewListSkeleton() {
  return <div className="h-24 animate-pulse rounded-2xl bg-slate-900" />;
}
