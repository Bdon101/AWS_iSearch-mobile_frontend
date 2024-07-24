import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'

import { DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer"
import { DrawerNavigationHelpers } from "@react-navigation/drawer/lib/typescript/src/types";

import { useToast } from "react-native-toast-notifications";
import { useSession } from "@/components/Auth/SessionProvider";

type CustomeDrawerContentProps = {
	navigation: DrawerNavigationHelpers;
};

// custom content for the incident navigation drawer 
export function CustomDrawerContent(props: CustomeDrawerContentProps) {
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
		<DrawerContentScrollView>
			{/* 
				TODO:
				display the name of the opened incident, 
				onPress => return to incident dashboard 
				*/}
			<Text
				style={styles.drawerName}
				onPress={() => props.navigation.toggleDrawer()}
			>
				[Incident Name]
			</Text>
	
			{/*  
				TODO: each item [should] redirect to a nav page of the specified forms
			*/}
			<DrawerItem
				label={"All Forms"}
				labelStyle={styles.drawerLable}
				onPress={() => router.push("/(formViews)/AllForms")}
			/>
			<DrawerItem
				label={"Check-in and Briefing"}
				labelStyle={styles.drawerLable}
				onPress={() => router.push("/(formViews)/AllForms")}
			/>
			<DrawerItem
				label={"Assignment"}
				labelStyle={styles.drawerLable}
				onPress={() => router.push("/(formViews)/AllForms")}
			/>
			<DrawerItem
				label={"Debriefing"}
				labelStyle={styles.drawerLable}
				onPress={() => router.push("/(formViews)/AllForms")}
			/>
			<DrawerItem
				label={"Clues"}
				labelStyle={styles.drawerLable}
				onPress={() => router.push("/(formViews)/AllForms")}
			/>
			<DrawerItem
				label={"ICS"}
				labelStyle={styles.drawerLable}
				onPress={() => router.push("/(formViews)/AllForms")}
			/>
			<DrawerItem
				label={"Radio"}
				labelStyle={styles.drawerLable}
				onPress={() => router.push("/(formViews)/AllForms")}
			/>
			<DrawerItem
				label={"Missing Person Questionare"}
				labelStyle={styles.drawerLable}
				onPress={() => router.push("/(formViews)/AllForms")}
			/>
		</DrawerContentScrollView>
  
		{/* sign out button at the bottom of the drawer */}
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
	drawerName: {
		color: "white",
		fontSize: 20,
		fontWeight: "bold",
		alignSelf: "center",
		padding: 20,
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
