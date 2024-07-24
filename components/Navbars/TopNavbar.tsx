// currently not being used, effectively copied into @app/(app)/incidents/[incidentId]/(tabs)/_layout.tsx

import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";

import {
  AllFormsNav,
  CheckinBriefingNav,
  AssignmentNav,
  DebriefingNav,
  CluesNav,
  ICSNav,
  RadioNav,
  MissingPersonQuestionnaireNav,
} from "./FormsNav";

import { useSession } from "@/components/Auth/SessionProvider";
import { router, useRouter } from "expo-router";
import { useToast } from "react-native-toast-notifications";

import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerToggleButton,
  DrawerItem,
} from "@react-navigation/drawer";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { useNavigation } from "@react-navigation/native";
import { DrawerNavigationHelpers } from "@react-navigation/drawer/lib/typescript/src/types";
import SignIn from "@/app/sign-in";

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

// mimicing signin for testing
function TestSignIn() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text
        style={{ color: "blue" }}
        onPress={() => {
          // router.replace("/FormsNav") //after auth -> incidents
          navigation.navigate("Incidents" as never);
        }}
      >
        sign in
      </Text>
    </View>
  );
}

// mimicing incident page for testing
function TestIncidents() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontWeight: "bold", fontSize: 20 }}>Incidents:</Text>
      <Text
        style={{ justifyContent: "center" }}
        onPress={() => navigation.navigate("Dashboard" as never)}
      >
        Incident 1
      </Text>
      <Text onPress={() => navigation.navigate("Dashboard" as never)}>
        Incident 2
      </Text>
      <Text onPress={() => navigation.navigate("Root" as never)}>
        {"<— Back"}
      </Text>
    </View>
  );
}

// test dashboard page
function TestDashboard() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text onPress={() => navigation.navigate("Root" as never)}>
        back to home
      </Text>
    </View>
  );
}

type CustomeDrawerContentProps = {
  navigation: DrawerNavigationHelpers;
};

// the contents of the drawer navigator
function CustomDrawerContent(props: CustomeDrawerContentProps) {
  const { signOut } = useSession();
  const toast = useToast();
  const router = useRouter();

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
					each item redirects to a nav page of the specified forms
				*/}
        <DrawerItem
          label={"All Forms"}
          labelStyle={styles.drawerLable}
          onPress={() => props.navigation.navigate("AllFormsNav" as never)}
        />
        <DrawerItem
          label={"Check-in and Briefing"}
          labelStyle={styles.drawerLable}
          onPress={() =>
            props.navigation.navigate("CheckinBriefingNav" as never)
          }
        />
        <DrawerItem
          label={"Assignment"}
          labelStyle={styles.drawerLable}
          onPress={() => props.navigation.navigate("AssignmentNav" as never)}
        />
        <DrawerItem
          label={"Debriefing"}
          labelStyle={styles.drawerLable}
          onPress={() => props.navigation.navigate("DebriefingNav" as never)}
        />
        <DrawerItem
          label={"Clues"}
          labelStyle={styles.drawerLable}
          onPress={() => props.navigation.navigate("CluesNav" as never)}
        />
        <DrawerItem
          label={"ICS"}
          labelStyle={styles.drawerLable}
          onPress={() => props.navigation.navigate("ICSNav" as never)}
        />
        <DrawerItem
          label={"Radio"}
          labelStyle={styles.drawerLable}
          onPress={() => props.navigation.navigate("RadioNav" as never)}
        />
        <DrawerItem
          label={"Missing Person Questionare"}
          labelStyle={styles.drawerLable}
          onPress={() =>
            props.navigation.navigate("MissingPersonQuestionnaireNav" as never)
          }
        />
      </DrawerContentScrollView>

      {/* TODO: sign out button */}
      <TouchableOpacity
        style={styles.signOutButton}
        onPress={() => handleSubmit("signOut")}
      >
        <Text style={styles.drawerLable}>sign out</Text>
      </TouchableOpacity>
    </View>
  );
}

// nav bar across the top of each page
const TopNavBar = () => {
  const navigation = useNavigation();

  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: custColors.standardGreen },
        headerTitleStyle: { display: "none" },
        drawerPosition: "right",

        // the left button of the header always redirects to the incidents home page
        headerLeft: () => (
          <Pressable onPress={() => navigation.navigate("Incidents" as never)}>
            <Text style={styles.headerButton}>IntelliSAR</Text>
          </Pressable>
        ),
        headerRight: () => <DrawerToggleButton tintColor="white" />,
      }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      {/* navigation screens, need to be changed */}
      <Drawer.Screen
        name="sign-in"
        component={TestSignIn}
        options={{
          // headerShown: false,
          // swipeEnabled: false,
          headerRight: () => <Text></Text>,
        }}
      />
      <Stack.Screen
        name="Incidents"
        component={TestIncidents}
        options={{
          headerRight: () => <Text></Text>,
        }}
      />
      <Stack.Screen name="Dashboard" component={TestDashboard} />
      <Stack.Screen name="AllFormsNav" component={AllFormsNav} />
      <Stack.Screen name="CheckinBriefingNav" component={CheckinBriefingNav} />
      <Stack.Screen name="AssignmentNav" component={AssignmentNav} />
      <Stack.Screen name="DebriefingNav" component={DebriefingNav} />
      <Stack.Screen name="CluesNav" component={CluesNav} />
      <Stack.Screen name="ICSNav" component={ICSNav} />
      <Stack.Screen name="RadioNav" component={RadioNav} />
      <Stack.Screen
        name="MissingPersonQuestionnaireNav"
        component={MissingPersonQuestionnaireNav}
      />
    </Drawer.Navigator>
  );
};

const custColors = {
  standardGreen: "#00563A",
  darkTintGreen: "#00462A",
  lightTintGreen: "#10664A",
};

const styles = StyleSheet.create({
  headerButton: {
    color: "white",
    paddingLeft: 10,
    fontSize: 22,
  },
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

export default TopNavBar;
