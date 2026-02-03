import type { Email } from "@/types/email";
import EmailCard from "@/components/inbox-components/EmailCard";
import ActionButton from "@/components/inbox-components/ActionButton";
import WhyThisView from "@/components/inbox-components/WhyThisView";

type FocusModeLayoutProps = {
  importantEmails: Email[];
  summary?: string;
};

export default function FocusModeLayout({
  importantEmails,
  summary = "These emails need your immediate attention.",
}: FocusModeLayoutProps) {
  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto">

      <WhyThisView reason={summary} />

      <div className="flex flex-col gap-4">
        {importantEmails.slice(0, 5).map((email) => (
          <EmailCard
            key={email.id}
            sender={email.from}
            subject={email.subject}
            unread
          />
        ))}
      </div>

      <div className="pt-2">
        <ActionButton label="Open most important email" />
      </div>

    </div>
  );
}
