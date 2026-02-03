export async function fetchGmailMessages(token: string) {
  const res = await fetch(
    "https://www.googleapis.com/gmail/v1/users/me/messages?maxResults=25",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch Gmail messages");
  }

  const data = await res.json();
  return data.messages ?? [];
}
