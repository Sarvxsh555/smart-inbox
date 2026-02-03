type ActionButtonProps = {
  label: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
};

export default function ActionButton({
  label,
  onClick,
  variant = "primary",
}: ActionButtonProps) {
  const base =
    "px-4 py-2 rounded text-sm transition border";

  const styles =
    variant === "primary"
      ? "bg-sky-600 border-sky-600 hover:bg-sky-500"
      : "bg-slate-800 border-slate-700 hover:bg-slate-700";

  return (
    <button className={`${base} ${styles}`} onClick={onClick}>
      {label}
    </button>
  );
}
