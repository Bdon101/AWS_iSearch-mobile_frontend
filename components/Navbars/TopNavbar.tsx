import { router, usePathname } from "expo-router";
import { Text, Pressable, StyleSheet } from "react-native";
import { useEffect } from "react";

import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Drawer } from "expo-router/drawer";
import { DrawerToggleButton } from "@react-navigation/drawer";
import { CustomDrawerContent } from "@/components/Navbars/CustomDrawerContent";
import { useScreen } from "@/components/Navbars/NavbarProvider";

// nav bar across the top of each page
const TopNavBar = () => {
  const { updateShowForms } = useScreen();
  const pathName = usePathname();

  // if on the main incidents page, make sure form list is toggled off
  useEffect(() => {
    if (pathName.includes("incidents/")) {
      updateShowForms(true);
    } else {
      updateShowForms(false);
    }
  }, [pathName, updateShowForms]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          headerStyle: { backgroundColor: custColors.standardGreen },
          headerTitleStyle: { display: "none" },
          drawerPosition: "right",

          // the left button of the header redirects to the incidents home page
          headerLeft: () => (
            <Pressable
              onPress={() => {
                // if already on the incidents page, do nothing; else redirect
                if (pathName !== "/incidents") {
                  router.replace("/incidents");
                }
              }}
            >
              <Text style={styles.headerButton}>IntelliSAR</Text>
            </Pressable>
          ),

          // right button opens the drawer navigator
          headerRight: () => <DrawerToggleButton tintColor="white" />,
        }}
        // custom drawer contents for form navigation
        drawerContent={() => <CustomDrawerContent />}
      >
        {/* add <Drawer.Screen>s as needed  */}
      </Drawer>
    </GestureHandlerRootView>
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
});

export default TopNavBar;
