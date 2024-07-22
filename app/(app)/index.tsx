// Incident Page. Display all incident cards

import { Text, View } from "react-native";
import { useSession } from "@/components/Auth/SessionProvider";
import { router } from "expo-router";
import { useToast } from "react-native-toast-notifications";

export default function Index() {
  const { signOut } = useSession();
  const toast = useToast();

  const handleSubmit = async (type: "signOut") => {
    let res: string = "Failed";
    if (type === "signOut") {
      res = await signOut();
    }

    if (res === "Success!") {
      toast.show(res, {
        type: "success",
      });

      // Redirect to the sign-in page
      router.replace("/sign-in");
    } else {
      toast.show(res, {
        type: "danger",
      });
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text
        onPress={() => {
          // The `app/(app)/_layout.tsx` will redirect to the sign-in screen automatically.
          handleSubmit("signOut");
        }}
      >
        Sign Out
      </Text>
    </View>
  );
}
