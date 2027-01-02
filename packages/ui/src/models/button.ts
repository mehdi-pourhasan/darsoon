import type { ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary";

export type ButtonProps = {
  type: "button" | "submit";
  variant: ButtonVariant;
  disabled: boolean;
  children: ReactNode;
  onClick: (() => void) | null;
};
