import type { FileInputProps } from "../models/file-input";

export function FileInput({ name, accept, disabled }: FileInputProps) {
  return <input name={name} type="file" accept={accept} disabled={disabled} />;
}
