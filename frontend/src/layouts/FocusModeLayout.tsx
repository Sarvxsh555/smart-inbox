import type { Email } from "@/types/email";

type FocusModeLayoutProps = {
  importantEmails: Email[];
  summary?: string; // ✅ added to match Tambo schema
};

export default function FocusModeLayout({
  importantEmails,
  summary,
}: FocusModeLayoutProps) {
  return (
    <main className="min-h-screen bg-zinc-50 p-10">
      <h1 className="text-xl font-semibold">Focus Mode</h1>

      {summary && (
        <p className="mt-2 max-w-xl text-sm text-zinc-600">
          {summary}
        </p>
      )}

      <div className="mt-6 space-y-4">
        {importantEmails.map((email) => (
          <div
            key={email.id}
            className="rounded-lg bg-white p-4 shadow-sm"
          >
            <div className="font-medium">{email.subject}</div>
            <div className="text-sm text-zinc-600">{email.from}</div>
          </div>
        ))}
      </div>
    </main>
  );
}
