export type InputType = "text" | "email" | "password" | "date";

export type InputProps = {
  name: string;
  type: InputType;
  defaultValue: string;
  disabled: boolean;
};
