import type { SelectOption } from "./select-option";

export type SelectProps = {
  name: string;
  defaultValue: string;
  options: SelectOption[];
  disabled: boolean;
};
