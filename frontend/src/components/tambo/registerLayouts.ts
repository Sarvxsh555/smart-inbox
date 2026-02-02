import { z } from "zod";
import type { TamboComponent } from "@tambo-ai/react";

import FocusModelLayout from "@/layouts/FocusModeLayout";
import ReviewModelLayout from "@/layouts/ReviewModeLayout";
import CleanupModelLayout from "@/layouts/CleanupModeLayout";
import TestLayout from "@/layouts/TestLayout";

/* ---------- Shared Email Schema ---------- */
const EmailSchema = z.object({
  id: z.string(),
  from: z.string(),
  subject: z.string(),
  snippet: z.string(),
  isUnread: z.boolean(),
});

/* ---------- Focus Mode Layout ---------- */
export const FocusLayoutComponent: TamboComponent = {
  name: "FocusLayout",
  description:
    "Use when the user wants to see only urgent or important emails and reduce overload.",
  component: FocusModelLayout,
  propsSchema: z.object({
    importantEmails: z.array(EmailSchema),
    summary: z.string().optional(),
  }),
};

/* ---------- Review Mode Layout ---------- */
export const ReviewLayoutComponent: TamboComponent = {
  name: "ReviewLayout",
  description:
    "Use when the user wants to review or scan their inbox calmly.",
  component: ReviewModelLayout,
  propsSchema: z.object({
    emails: z.array(EmailSchema),
    unreadCount: z.number(),
  }),
};

/* ---------- Cleanup Mode Layout ---------- */
export const CleanupLayoutComponent: TamboComponent = {
  name: "CleanupLayout",
  description:
    "Use when the user wants to clean their inbox, delete promotions, or reduce clutter.",
  component: CleanupModelLayout,
  propsSchema: z.object({
    junkStats: z.object({
      promotions: z.number(),
      newsletters: z.number(),
    }),
  }),
};


export const TestLayoutComponent: TamboComponent = {
  name: "TestLayout", // 🔴 MUST MATCH PROMPT EXACTLY
  description: "Simple test layout with no props.",
  component: TestLayout,
  propsSchema: z.object({}), // ✅ no props
};