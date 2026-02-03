"use client";

import FocusModeLayout from "@/layouts/FocusModeLayout";
import ReviewModeLayout from "@/layouts/ReviewModeLayout";
import CleanupModeLayout from "@/layouts/CleanupModeLayout";
import { MessageThreadCollapsible } from "@/components/tambo/message-thread-collapsible";
const mockEmails = [
  {
    id: "1",
    from: "Boss",
    sender: "Boss",
    subject: "Project deadline update",
    snippet: "Please review the updated deadline…",
    unread: true,
  },
  {
    id: "2",
    from: "HR",
    sender: "HR Team",
    subject: "Policy reminder",
    snippet: "This is a reminder about company policy…",
    unread: false,
  },
  {
    id: "3",
    from: "GitHub",
    sender: "GitHub",
    subject: "New security alert",
    snippet: "A new security alert was detected…",
    unread: true,
  },
];

export default function TestUIPage() {
  return (
    <div className="h-[calc(100vh-3.5rem)] w-full bg-slate-900 p-6">
      <div className="h-full w-full rounded-lg border border-slate-800 bg-slate-950 overflow-auto">

        <div className="p-6 space-y-16">

          {/* FOCUS MODE */}
          <section>
            <h2 className="mb-4 text-sm text-slate-400">
              Focus Mode (3–5 important emails)
            </h2>
            <FocusModeLayout
              importantEmails={mockEmails}
              summary="These emails are important based on sender and urgency."
            />
          </section>

          {/* REVIEW MODE */}
          <section>
            <h2 className="mb-4 text-sm text-slate-400">
              Review Mode (stats + list)
            </h2>
            <ReviewModeLayout
              emails={mockEmails}
              unreadCount={2}
            />
          </section>

          {/* CLEANUP MODE */}
          <section>
            <h2 className="mb-4 text-sm text-slate-400">
              Cleanup Mode (batch safe actions)
            </h2>
            <CleanupModeLayout
              junkStats={{
                promotions: 12,
                newsletters: 7,
              }}
            />
          </section>

        </div>

      </div>
      <div className="flex-1 overflow-hidden p-6">
  <div className="
    h-full
    rounded-lg
    border border-slate-800
    bg-slate-950
    shadow-sm
  ">
    <div className="h-full overflow-y-auto p-5">
      <MessageThreadCollapsible />
    </div>
  </div>
</div>

    </div>
    
  );
}
