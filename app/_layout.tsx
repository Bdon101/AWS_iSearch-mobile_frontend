// should include top navbar here. This is root layout for all pages

import { Slot } from "expo-router";
import { SessionProvider } from "@/components/Auth/SessionProvider";

export default function RootLayout() {
  return (
    <SessionProvider>
      <Slot />
    </SessionProvider>
  );
}
