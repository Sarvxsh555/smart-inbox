import ActionButton from "@/components/inbox-components/ActionButton";

type WelcomeLayoutProps = {
  onConnectGmail: () => void;
};

export default function WelcomeLayout({
  onConnectGmail,
}: WelcomeLayoutProps) {
  return (
    <div className="max-w-xl mx-auto text-center flex flex-col gap-6">

      <div className="rounded-lg border border-slate-800 bg-slate-900 p-8">
        <h1 className="text-xl font-semibold">
          Welcome to Smart Inbox
        </h1>

        <p className="mt-3 text-sm text-slate-400">
          This inbox adapts its entire UI using AI — not rules or filters.
        </p>

        <div className="mt-6 flex justify-center">
          <ActionButton
            label="Connect Gmail"
            onClick={onConnectGmail}
          />
        </div>
      </div>

    </div>
  );
}
