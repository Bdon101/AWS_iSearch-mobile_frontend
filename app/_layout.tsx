// should include top navbar here. This is root layout for all pages

import { Slot } from "expo-router";

import TopNavBar from "@/components/Navbars/TopNavbar";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar, SafeAreaView, View } from "react-native";

export default function RootLayout() {
  return (
      <NavigationContainer independent={true}>
        <StatusBar backgroundColor='white' barStyle='light-content' />
        <TopNavBar />
        {/* // <SessionProvider> For future use with authentication */}
        {/* <Slot /> */}
        {/* // </SessionProvider> */}
    </NavigationContainer>
  );
}
