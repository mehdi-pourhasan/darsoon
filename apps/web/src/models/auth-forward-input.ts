import type { LoginInput } from "@darsikhoon/frontend-shared/models/login";
import type { RegisterInput } from "@/models/auth";

export type AuthForwardInput =
  { action: "login"; body: LoginInput } | { action: "register"; body: RegisterInput };
