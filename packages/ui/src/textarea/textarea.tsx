import { FIELD_CONTROL_CLASS } from "../constants/classes";
import type { TextareaProps } from "../models/textarea";

export function Textarea({ name, defaultValue, disabled }: TextareaProps) {
  return (
    <textarea
      name={name}
      defaultValue={defaultValue}
      disabled={disabled}
      className={`min-h-24 ${FIELD_CONTROL_CLASS}`}
    />
  );
}
