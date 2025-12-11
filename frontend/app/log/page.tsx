"use client";

import { LogUsagePage } from "@/components/pages/LogUsagePage";
import { AppProviders } from "@/components/AppProviders";

export default function LogPage() {
  return (
    <AppProviders>
      <LogUsagePage />
    </AppProviders>
  );
}

