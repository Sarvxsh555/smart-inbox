import EmailCard from "./EmailCard";

type Email = {
  id: string;
  sender: string;
  subject: string;
  snippet?: string;
  unread?: boolean;
};

type EmailListProps = {
  emails: Email[];
};

export default function EmailList({ emails }: EmailListProps) {
  return (
    <div className="flex flex-col gap-3 overflow-y-auto">
      {emails.map((email) => (
        <EmailCard
          key={email.id}
          sender={email.sender}
          subject={email.subject}
          snippet={email.snippet}
          unread={email.unread}
        />
      ))}
    </div>
  );
}
