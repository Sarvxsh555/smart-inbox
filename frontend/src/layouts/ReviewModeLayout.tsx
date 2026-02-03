import type { Email } from "@/types/email";
import EmailList from "@/components/inbox-components/EmailList";
import StatsCard from "@/components/inbox-components/StatsCard";
import WhyThisView from "@/components/inbox-components/WhyThisView";

type ReviewModeLayoutProps = {
  emails: Email[];
  unreadCount: number;
  reason?: string;
};

export default function ReviewModeLayout({
  emails,
  unreadCount,
  reason = "You have multiple emails that need review.",
}: ReviewModeLayoutProps) {
  return (
    <div className="flex flex-col gap-6 h-full">

      <WhyThisView reason={reason} />

      <div className="grid grid-cols-2 gap-4">
        <StatsCard label="Total emails" value={emails.length} />
        <StatsCard label="Unread" value={unreadCount} />
      </div>

      <div className="flex-1 overflow-hidden">
        <EmailList
          emails={emails.map((e) => ({
            id: e.id,
            sender: e.from,
            subject: e.subject,
          }))}
        />
      </div>

    </div>
  );
}
