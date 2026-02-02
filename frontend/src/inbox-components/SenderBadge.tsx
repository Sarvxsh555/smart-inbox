type SenderBadgeProps = {
  label: string;
};

export default function SenderBadge({ label }: SenderBadgeProps) {
  return (
    <span className="rounded-full bg-zinc-200 px-3 py-1 text-xs">
      {label}
    </span>
  );
}
