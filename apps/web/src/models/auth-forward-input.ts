import type { LoginInput, RegisterInput } from "@/models/auth";

export type AuthForwardInput =
  { action: "login"; body: LoginInput } | { action: "register"; body: RegisterInput };
