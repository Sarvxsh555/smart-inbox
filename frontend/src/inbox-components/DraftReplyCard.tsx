type DraftReplyCardProps = {
  draftText: string;
};

export default function DraftReplyCard({ draftText }: DraftReplyCardProps) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
      <h3 className="font-medium">Suggested Reply</h3>
      <p className="mt-2 text-sm text-zinc-700">{draftText}</p>
    </div>
  );
}
