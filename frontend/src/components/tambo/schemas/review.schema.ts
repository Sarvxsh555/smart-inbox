import { z } from "zod";
import { EmailSchema } from "./email.schema";

export const ReviewSchema = z.object({
  emails: z.array(EmailSchema).default([]),
});

export type ReviewProps = z.infer<typeof ReviewSchema>;
