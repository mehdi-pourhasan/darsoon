import { z } from "zod";
import { PAYER_ROLE } from "@/constants/roles/payer-role";
import { TUTOR_ROLE } from "@/constants/roles/tutor-role";

const email = z.email().trim();

export const loginSchema = z.object({
  email,
  password: z.string().min(1),
});

export const registerSchema = z.object({
  email,
  password: z.string().min(8),
  displayName: z.string().trim().min(1).max(80),
  role: z.enum([PAYER_ROLE, TUTOR_ROLE]),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
