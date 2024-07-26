import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'

import { DrawerNavigationHelpers } from "@react-navigation/drawer/lib/typescript/src/types";

import { useToast } from "react-native-toast-notifications";
import { useSession } from "@/components/Auth/SessionProvider";

type CustomeDrawerContentProps = {
	navigation: DrawerNavigationHelpers;
};

// custom content for the incident page drawer
// only content is the signout button
export function CustomSignOutDrawer(props: CustomeDrawerContentProps) {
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
  
	return (
	  <View style={{ flex: 1, backgroundColor: custColors.standardGreen }}>
		<TouchableOpacity
		  style={styles.signOutButton}
		  onPress={() => handleSubmit("signOut")}
		>
		  <Text style={styles.drawerLable}>sign out</Text>
		</TouchableOpacity>
	  </View>
	);
}

const custColors = {
	standardGreen: "#00563A",
	darkTintGreen: "#00462A",
	lightTintGreen: "#10664A",
};

const styles = StyleSheet.create({
	drawerLable: {
		color: "white",
	},
	signOutButton: {
		backgroundColor: custColors.darkTintGreen,
		height: 60,
		justifyContent: "center",
		alignItems: "center",
		borderTopLeftRadius: 40,
		borderTopRightRadius: 40,
		position: "absolute",
		left: 0,
		right: 0,
		bottom: 0,
	},
});
