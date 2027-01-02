import type { FieldProps } from "../models/field";

export function Field({ label, children }: FieldProps) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      {label}
      {children}
    </label>
  );
}
