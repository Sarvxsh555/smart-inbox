import StatsCard from "@/components/inbox-components/StatsCard";
import ActionButton from "@/components/inbox-components/ActionButton";
import WhyThisView from "@/components/inbox-components/WhyThisView";

type CleanupModeLayoutProps = {
  junkStats: {
    promotions: number;
    newsletters: number;
  };
  reason?: string;
};

export default function CleanupModeLayout({
  junkStats,
  reason = "These emails are low priority and safe to clean up.",
}: CleanupModeLayoutProps) {
  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto">

      <WhyThisView reason={reason} />

      <div className="grid grid-cols-2 gap-4">
        <StatsCard
          label="Promotions"
          value={junkStats.promotions}
        />
        <StatsCard
          label="Newsletters"
          value={junkStats.newsletters}
        />
      </div>

      <div className="flex gap-3 pt-2">
        <ActionButton label="Archive all" />
        <ActionButton label="Cancel" variant="secondary" />
      </div>

    </div>
  );
}
