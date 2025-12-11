"use client";

import { LeaderboardPage } from "@/components/pages/LeaderboardPage";
import { AppProviders } from "@/components/AppProviders";

export default function Leaderboard() {
  return (
    <AppProviders>
      <LeaderboardPage />
    </AppProviders>
  );
}

