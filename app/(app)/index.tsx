// Post authentication landing page, forwards to incidents
import { Redirect, router } from "expo-router";

export default function Index() {
  router.replace("/incidents/")
  return <></>;
  // return <Redirect href="/incidents" />;
}
