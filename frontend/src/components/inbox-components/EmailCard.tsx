type EmailCardProps = {
  sender: string;
  subject: string;
  snippet?: string;
  unread?: boolean;
};

export default function EmailCard({
  sender,
  subject,
  snippet,
  unread = false,
}: EmailCardProps) {
  return (
    <div
      className={`rounded-md border border-slate-800 bg-slate-900 p-4 ${
        unread ? "ring-1 ring-slate-600" : ""
      }`}
    >
      <div className="flex justify-between items-start">
        <div className="text-sm font-medium">{sender}</div>
        {unread && (
          <span className="text-xs text-sky-400">Unread</span>
        )}
      </div>

      <div className="mt-1 text-sm text-slate-200">
        {subject}
      </div>

      {snippet && (
        <div className="mt-1 text-xs text-slate-400">
          {snippet}
        </div>
      )}
    </div>
  );
}
