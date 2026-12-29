import { z } from "zod";
import { PAYER_ROLE } from "@/constants/roles/payer-role";
import { TUTOR_ROLE } from "@/constants/roles/tutor-role";

export const registerSchema = z.object({
  email: z.email().trim(),
  password: z.string().min(8),
  displayName: z.string().trim().min(1).max(80),
  role: z.enum([PAYER_ROLE, TUTOR_ROLE]),
});

export type RegisterInput = z.infer<typeof registerSchema>;
