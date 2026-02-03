type WhyThisViewProps = {
  reason: string;
};

export default function WhyThisView({ reason }: WhyThisViewProps) {
  return (
    <div className="rounded-md border border-slate-800 bg-slate-900 p-4 text-xs text-slate-400">
      <strong className="block mb-1 text-slate-300">
        Why this view?
      </strong>
      {reason}
    </div>
  );
}
