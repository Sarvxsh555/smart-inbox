import { z } from "zod";
import { EmailSchema } from "./email.schema";

export const ReviewSchema = z.object({
emails: z.array(EmailSchema).default([]),
  unreadCount: z.number().default(0),
});

export type ReviewProps = z.infer<typeof ReviewSchema>;
