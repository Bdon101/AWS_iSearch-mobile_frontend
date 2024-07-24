// incident layout. Should include top navbar that links to form list and bottom navbar to form views

import { router } from "expo-router";
import { Text, Pressable, StyleSheet } from 'react-native'

import { GestureHandlerRootView } from "react-native-gesture-handler"
import { Drawer } from "expo-router/drawer";
import { DrawerToggleButton } from "@react-navigation/drawer"
import { CustomDrawerContent } from "@/components/Navbars/CustomDrawerContent";

// DON'T USE index.tsx FOR THIS RIGHT NOW. ONLY LINK TO FORM TABS
export default function IncidentLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          headerStyle: { backgroundColor: custColors.standardGreen },
          headerTitleStyle: { display: "none" },
          drawerPosition: "right",

          // the left button of the header redirects to the incidents home page
          headerLeft: () => (
            <Pressable onPress={() => router.push("/incidents/")}>
              <Text style={styles.headerButton}>IntelliSAR</Text>
            </Pressable>
          ),

          // right button opens the drawer navigator
          headerRight: () => <DrawerToggleButton tintColor="white" />,
        }}

        // custom drawer contents for form navigation
        drawerContent={(props) => <CustomDrawerContent {...props} />}
      >
        {/* add <Drawer.Screen>s as needed  */}
      </Drawer>
    </GestureHandlerRootView>
  )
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
  }
});
