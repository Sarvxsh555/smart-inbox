"use client";

import { useEffect, useRef } from "react";
import { useTamboThread } from "@tambo-ai/react";
import { MessageThreadCollapsible } from "@/components/tambo/message-thread-collapsible";

export default function Home() {
  const { sendThreadMessage } = useTamboThread();
  const sent = useRef(false);

  useEffect(() => {
    if (sent.current) return;
    sent.current = true;

    sendThreadMessage(`
Here is the user's inbox:

- 3 urgent emails from boss and HR
- 12 unread newsletters
- 8 promotions

User says: "I'm overwhelmed"

Decide the best layout and render it.
`);

  }, [sendThreadMessage]);

  return (
    <div className="h-[calc(100vh-3.5rem)] w-full bg-slate-900 p-6">
      {/* Canvas Surface */}
      <div className="h-full w-full rounded-lg border border-slate-800 bg-slate-950 flex flex-col">
        
        {/* Canvas Header (optional, n8n-style panel title) */}
        <div className="px-5 py-3 border-b border-slate-800 text-sm text-slate-400">
          AI Workspace
        </div>

        {/* AI Output Area */}
        <div className="flex-1 overflow-hidden p-6">
          <div className="
            h-full
            rounded-lg
            border border-slate-800
            bg-slate-950
            shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]
          ">
            <div className="h-full overflow-y-auto p-5">
              <MessageThreadCollapsible />
            </div>
          </div>
        </div>


      </div>
    </div>
  );
}
