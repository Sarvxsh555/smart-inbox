type GmailHeader = {
  name: string;
  value: string;
};

type GmailMessage = {
  id: string;
  snippet?: string;
  labelIds?: string[];
  payload?: {
    headers?: GmailHeader[];
  };
};

export type NormalizedEmail = {
  id: string;
  subject: string;
  from: string;
  snippet: string;
  unread: boolean;
};

export function normalizeEmail(message: GmailMessage): NormalizedEmail {
  const headers = message.payload?.headers ?? [];

  const subject =
    headers.find((h) => h.name === "Subject")?.value ??
    "(No subject)";

  const from =
    headers.find((h) => h.name === "From")?.value ??
    "Unknown sender";

  return {
    id: message.id,
    subject,
    from,
    snippet: message.snippet ?? "",
    unread: !message.labelIds?.includes("READ"),
  };
}
