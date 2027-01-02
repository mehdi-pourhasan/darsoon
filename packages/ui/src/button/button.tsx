import { PRIMARY_BUTTON_CLASS, SECONDARY_BUTTON_CLASS } from "../constants/classes";
import type { ButtonProps } from "../models/button";

function ignoreClick() {}

export function Button({ type, variant, disabled, children, onClick }: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={variant === "primary" ? PRIMARY_BUTTON_CLASS : SECONDARY_BUTTON_CLASS}
      onClick={onClick === null ? ignoreClick : onClick}
    >
      {children}
    </button>
  );
}
