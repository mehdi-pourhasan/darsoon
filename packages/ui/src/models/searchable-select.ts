import type { SelectOption } from "./select-option";

export type SearchableSelectProps = {
  name: string;
  label: string;
  options: SelectOption[];
  value: string;
  disabled: boolean;
  searchPlaceholder: string;
  emptyLabel: string;
  onChange: (value: string) => void;
};
