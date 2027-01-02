import { FIELD_CONTROL_CLASS } from "../constants/classes";
import type { SelectProps } from "../models/select";

export function Select({ name, defaultValue, options, disabled }: SelectProps) {
  return (
    <select
      name={name}
      defaultValue={defaultValue}
      disabled={disabled}
      className={FIELD_CONTROL_CLASS}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
