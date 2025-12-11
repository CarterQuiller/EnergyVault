"use client";

import { ProfilePage } from "@/components/pages/ProfilePage";
import { AppProviders } from "@/components/AppProviders";

export default function Profile() {
  return (
    <AppProviders>
      <ProfilePage />
    </AppProviders>
  );
}

