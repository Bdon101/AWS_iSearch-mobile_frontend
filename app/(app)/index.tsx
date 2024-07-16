// Incident Page. Display all incident cards

import { Text, View } from "react-native";
import { useSession } from "@/components/Auth/SessionProvider";
import { router } from "expo-router";

export default function Index() {
  const { signOut } = useSession();

  const handleSubmit = async (type: "signOut") => {
    let res: boolean = false;
    if (type === "signOut") {
      res = await signOut();
    }

    if (res === true) {
      // Redirect to the sign-in page
      router.replace("/sign-in");
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text
        onPress={() => {
          // The `app/(app)/_layout.tsx` will redirect to the sign-in screen.
          handleSubmit("signOut");
        }}
      >
        Sign Out
      </Text>
    </View>
  );
}
