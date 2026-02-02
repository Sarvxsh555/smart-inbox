import { z } from "zod";

export const EmailSchema = z.object({
  id: z.string(),
  from: z.string(),
  subject: z.string(),
  snippet: z.string(),
  isUnread: z.boolean(),
});

export type Email = z.infer<typeof EmailSchema>;
