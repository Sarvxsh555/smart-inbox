type CleanupModeLayoutProps = {
  junkStats: {
    promotions: number;
    newsletters: number;
  };
};

export default function CleanupModeLayout({
  junkStats,
}: CleanupModeLayoutProps) {
  return (
    <main className="min-h-screen bg-zinc-50 p-10">
      <h1 className="text-xl font-semibold">Cleanup Mode</h1>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="rounded bg-white p-4 shadow-sm">
          Promotions: {junkStats.promotions}
        </div>
        <div className="rounded bg-white p-4 shadow-sm">
          Newsletters: {junkStats.newsletters}
        </div>
      </div>
    </main>
  );
}
