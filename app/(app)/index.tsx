// Post authentication landing page, forwards to incidents

import { Redirect } from "expo-router";

export default function Index() {
  return <Redirect href="/incidents" />;
}
