    type BulkActionBarProps = {
  onConfirm: () => void;
  onCancel: () => void;
};

export default function BulkActionBar({
  onConfirm,
  onCancel,
}: BulkActionBarProps) {
  return (
    <div className="mt-6 flex gap-4">
      <button
        onClick={onConfirm}
        className="rounded bg-black px-4 py-2 text-white"
      >
        Confirm
      </button>
      <button
        onClick={onCancel}
        className="rounded border px-4 py-2"
      >
        Cancel
      </button>
    </div>
  );
}
