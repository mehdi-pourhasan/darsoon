import { FIELD_CONTROL_CLASS } from "../constants/classes";
import type { InputProps } from "../models/input";

export function Input({ name, type, defaultValue, disabled }: InputProps) {
  return (
    <input
      name={name}
      type={type}
      defaultValue={defaultValue}
      disabled={disabled}
      className={FIELD_CONTROL_CLASS}
    />
  );
}
