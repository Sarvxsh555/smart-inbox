"use client";

import { useEffect } from "react";
import { TamboProvider } from "@tambo-ai/react";
import {
  FocusLayoutComponent,
  ReviewLayoutComponent,
  CleanupLayoutComponent,
  TestLayoutComponent,
} from "@/components/tambo/registerLayouts";
import { mockInboxContext } from "@/mock/mockInboxContext";

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const hash = new URLSearchParams(window.location.hash.slice(1));
    const token = hash.get("access_token");

    if (token) {
      localStorage.setItem("gmail_access_token", token);
      window.history.replaceState({}, document.title, window.location.pathname);
      console.log("✅ Gmail access token stored");
    }
  }, []);

  return (
    <TamboProvider
      apiKey={process.env.NEXT_PUBLIC_TAMBO_API_KEY!}
      components={[
        TestLayoutComponent,
        FocusLayoutComponent,
        ReviewLayoutComponent,
        CleanupLayoutComponent,
      ]}
      contextHelpers={{
        inbox: () => mockInboxContext, // will replace next
      }}
    >
      {children}
    </TamboProvider>
  );
}
