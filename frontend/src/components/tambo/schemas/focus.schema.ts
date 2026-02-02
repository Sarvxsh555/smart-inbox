import { z } from "zod";
import { EmailSchema } from "./email.schema";

export const FocusSchema = z.object({
  importantEmails: z.array(EmailSchema).default([]),
});

export type FocusProps = z.infer<typeof FocusSchema>;
