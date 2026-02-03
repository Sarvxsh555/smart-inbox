import { fetchGmailMessages } from "./fetchMessages";
import { fetchMessageDetails } from "./fetchMessageDetails";
import { normalizeEmail, NormalizedEmail } from "./normalizeEmail";

type GmailMessageRef = {
  id: string;
  threadId: string;
};

export async function loadInbox(
  token: string
): Promise<NormalizedEmail[]> {
  const messageRefs: GmailMessageRef[] =
    await fetchGmailMessages(token);

  const detailedMessages = await Promise.all(
    messageRefs.slice(0, 20).map((m) =>
      fetchMessageDetails(token, m.id)
    )
  );

  return detailedMessages.map(normalizeEmail);
}
