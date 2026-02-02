type WelcomeLayoutProps = {
  onConnectGmail: () => void;
};

export default function WelcomeLayout({ onConnectGmail }: WelcomeLayoutProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50">
      <div className="max-w-xl rounded-xl bg-white p-10 shadow-sm">
        <h1 className="text-2xl font-semibold">Welcome to Smart Inbox</h1>

        <p className="mt-4 text-zinc-600">
          This inbox adapts its entire UI using AI — not rules or filters.
        </p>

        <button
          onClick={onConnectGmail}
          className="mt-6 rounded-lg bg-black px-6 py-3 text-white"
        >
          Connect Gmail
        </button>
      </div>
    </main>
  );  
}
