import type { Email } from "@/types/email";

type EmailCardProps = {
  email: Email;
};

export default function EmailCard({ email }: EmailCardProps) {
  return (
    <div className="rounded-lg bg-white p-4 shadow-sm">
      <div className="font-medium">{email.subject}</div>
      <div className="text-sm text-zinc-600">{email.from}</div>
    </div>
  );
}
