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

    // 🔥 SIMPLE TEST PROMPT
    sendThreadMessage("Render the TestLayout.");
  }, [sendThreadMessage]);

  return (
    <main style={{ padding: 40 }}>
      <h1>🧪 LLM Health Check</h1>
      <MessageThreadCollapsible />
    </main>
  );
}
