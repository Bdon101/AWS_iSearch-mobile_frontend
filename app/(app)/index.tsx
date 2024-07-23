// Incident Page. Display all incident cards

import { Text, View } from "react-native";
import { useSession } from "@/components/Auth/SessionProvider";
import { router } from "expo-router";
import { useToast } from "react-native-toast-notifications";
import { Redirect } from "expo-router";

export default function Index() {
  return (
    <Redirect href='/incidents' />
  );
}
