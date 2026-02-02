import type { Email } from "@/types/email";

type ReviewModeLayoutProps = {
  emails: Email[];
  unreadCount: number;
};

export default function ReviewModeLayout({
  emails,
  unreadCount,
}: ReviewModeLayoutProps) {
  return (
    <main className="min-h-screen bg-zinc-50 p-10">
      <h1 className="text-xl font-semibold">Inbox Review</h1>

      <p className="mt-2 text-zinc-600">
        Unread emails: {unreadCount}
      </p>

      <div className="mt-6 space-y-3">
        {emails.map((email) => (
          <div
            key={email.id}
            className="rounded bg-white p-3 shadow-sm"
          >
            {email.subject}
          </div>
        ))}
      </div>
    </main>
  );
}
