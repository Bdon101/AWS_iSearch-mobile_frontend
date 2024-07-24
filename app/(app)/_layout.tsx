import { Redirect, Stack, router } from "expo-router";
import { Text, Pressable, StyleSheet } from "react-native";
import { useSession } from "@/components/Auth/SessionProvider";
import { useToast } from "react-native-toast-notifications";

export default function AppLayout() {
  const { session, isLoading } = useSession();

  // You can keep the splash screen open, or render a loading screen like we do here.
  if (isLoading) {
    return <Text>Loading...</Text>;
  }

  // Only require authentication within the (app) group's layout as users
  // need to be able to access the (auth) group and sign in again.
  if (!session) {
    // On web, static rendering will stop here as the user is not authenticated
    // in the headless Node process that the pages are rendered in.
    return <Redirect href="/sign-in" />;
  }

  const { signOut } = useSession();
	const toast = useToast();

  // sign out logic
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

  // This layout can be deferred because it's not the root layout.
  return (
    <Stack 
      screenOptions={{
        headerStyle: { backgroundColor: custColors.standardGreen },
        headerTitle: "",

        // left button redirects to the incident page
        // basically loops to the current spot, can/probably should be changed to be decorative
        headerLeft: () => (
          <Pressable onPress={() => router.push("/incidents/")}>
            <Text style={styles.headerButton}>IntelliSAR</Text>
          </Pressable>
        ),

        // right button works as a sign out
        // TODO: make it nicer, maybe open a drawer to sign out options
        headerRight: () => (
          <Pressable onPress={() => handleSubmit("signOut")}>
            <Text style={styles.headerSignOut}>sign out</Text>
          </Pressable>
        )
      }}
   />
  );
}

const custColors = {
  standardGreen: "#00563A",
};

const styles = StyleSheet.create({
  headerButton: {
    color: "white",
    paddingLeft: 10,
    fontSize: 22,
  },
  headerSignOut: {
    color: 'white',
    paddingRight: 10,
    fontSize: 12
  }
});
