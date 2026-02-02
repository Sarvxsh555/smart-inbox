"use client";

import { TamboProvider } from "@tambo-ai/react";
import {
  FocusLayoutComponent,
  ReviewLayoutComponent,
  CleanupLayoutComponent,
} from "@/components/tambo/registerLayouts";
import { TestLayoutComponent } from "@/components/tambo/registerLayouts";
import { mockInboxContext } from "@/mock/mockInboxContext";

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <TamboProvider
      apiKey={process.env.NEXT_PUBLIC_TAMBO_API_KEY!}
      components={[
        TestLayoutComponent, // ✅ ADD THIS
        FocusLayoutComponent,
        ReviewLayoutComponent,
        CleanupLayoutComponent,
      ]}
    >
      {children}
    </TamboProvider>
  );
}
