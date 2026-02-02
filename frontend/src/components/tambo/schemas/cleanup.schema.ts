import { z } from "zod";
import { EmailSchema } from "./email.schema";

export const CleanupSchema = z.object({
  emails: z.array(EmailSchema).default([]),
  unreadCount: z.number().default(0),
});

export type CleanupProps = z.infer<typeof CleanupSchema>;
