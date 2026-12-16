"use client";

import type { ReactNode } from "react";
import { AppProviders } from "@/components/providers";
import { SiteFrame } from "@/components/site-frame";

export function RootProviders({ children }: { children: ReactNode }) {
  return (
    <AppProviders>
      <SiteFrame>{children}</SiteFrame>
    </AppProviders>
  );
}
