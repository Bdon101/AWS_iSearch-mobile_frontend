// should include top navbar here. This is root layout for all pages

import { Slot } from "expo-router";

export default function RootLayout() {
  return (
    // <SessionProvider> For future use with authentication
    <Slot />
    // </SessionProvider>
  );
}
