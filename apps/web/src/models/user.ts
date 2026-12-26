import { z } from "zod";

export const currentUserSchema = z.object({
  id: z.string().min(1),
  email: z.email(),
  displayName: z.string().min(1),
  roles: z.array(z.string()),
});

export type CurrentUser = z.infer<typeof currentUserSchema>;
