// should include top navbar here. This is root layout for all pages

import { Slot } from "expo-router";
import { SessionProvider } from "@/components/Auth/SessionProvider";
import { ToastProvider } from "react-native-toast-notifications";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { View, Text, Pressable, StatusBar, SafeAreaView, } from "react-native";

import TopNavBar from "@/components/Navbars/TopNavbar";
import { NavigationContainer } from "@react-navigation/native";

export default function RootLayout() {
  return (
    <NavigationContainer independent={true}>
      <StatusBar backgroundColor='white' barStyle='light-content' />
      <TopNavBar />
      <SessionProvider>
        <Slot />
      </SessionProvider>
    </NavigationContainer>
  );
}
