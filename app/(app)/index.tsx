// Post authentication landing page, forwards to incidents
import { router } from "expo-router";
import { useEffect } from "react";

export default function Index() {
  useEffect(() => {
    router.replace("/incidents/");
  }, [router]);

  return null;
}
