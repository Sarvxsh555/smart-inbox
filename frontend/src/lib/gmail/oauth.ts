export function startGmailOAuth() {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  if (!clientId) {
    console.error("❌ Missing NEXT_PUBLIC_GOOGLE_CLIENT_ID");
    alert("Google Client ID missing. Check .env.local");
    return;
  }

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: "http://localhost:3000",
    response_type: "token",
    scope: "https://www.googleapis.com/auth/gmail.readonly",
    include_granted_scopes: "true",
    prompt: "consent",
  });

  const oauthUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;

  console.log("🔐 OAuth URL:", oauthUrl);

  window.location.href = oauthUrl;
}
