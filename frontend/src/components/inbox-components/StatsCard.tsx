type StatsCardProps = {
  label: string;
  value: number | string;
};

export default function StatsCard({ label, value }: StatsCardProps) {
  return (
    <div className="rounded-md border border-slate-800 bg-slate-900 px-4 py-3">
      <div className="text-xs text-slate-400">{label}</div>
      <div className="text-lg font-semibold mt-1">{value}</div>
    </div>
  );
}
