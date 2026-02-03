"use client";

import { useEffect } from "react";
import { startGmailOAuth } from "@/lib/gmail/oauth";

export default function Navbar() {
  useEffect(() => {
    console.log(
      "CLIENT ID:",
      process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID
    );
  }, []);

  return (
    <div className="h-14 border-b border-slate-800 flex items-center justify-between px-6">
      <div className="text-sm font-semibold tracking-wide">
        Smart Inbox
      </div>

      <div className="flex gap-2">
        <button
          onClick={startGmailOAuth}
          className="px-3 py-1 text-sm rounded bg-slate-800 hover:bg-slate-700 transition"
        >
          Connect Gmail
        </button>

        <button
          className="px-3 py-1 text-sm rounded bg-slate-800 hover:bg-slate-700 transition"
        >
          Refresh Inbox
        </button>
      </div>
    </div>
  );
}
