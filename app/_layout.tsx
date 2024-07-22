// should include top navbar here. This is root layout for all pages

import { Slot } from "expo-router";
import { SessionProvider } from "@/components/Auth/SessionProvider";
import { ToastProvider } from "react-native-toast-notifications";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { View, Text, Pressable } from "react-native";

import TopNavBar from "@/components/Navbars/TopNavbar";
import { NavigationContainer } from "@react-navigation/native";

export default function RootLayout() {
  return (
    //   <NavigationContainer independent={true}>
    //     <StatusBar backgroundColor='white' barStyle='light-content' />
    //     <TopNavBar />
    //     {/* // <SessionProvider> For future use with authentication */}
    //     {/* <Slot /> */}
    //     {/* // </SessionProvider> */}
    // </NavigationContainer>
    <SessionProvider>
      <ToastProvider
        placement="top"
        dangerIcon={<MaterialCommunityIcons name="close" color="#fff" />}
        successIcon={
          <MaterialCommunityIcons name="check" color="#fff" size={18} />
        }
        offset={10}
        // Custom type example
        renderType={{
          with_close_button: (toast) => (
            <View
              style={{
                maxWidth: "85%",
                paddingVertical: 10,
                backgroundColor: "#fff",
                marginVertical: 4,
                borderRadius: 8,
                borderLeftColor: "#00C851",
                borderLeftWidth: 6,
                justifyContent: "center",
                paddingHorizontal: 16,
                flexDirection: "row",
              }}
            >
              <Text style={{ color: "#a3a3a3", marginRight: 16 }}>
                {toast.message}
              </Text>
              <Pressable
                onPress={() => toast.onHide()}
                style={{
                  marginLeft: "auto",
                  width: 25,
                  height: 25,
                  borderRadius: 5,
                  backgroundColor: "#333",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    color: "#fff",
                    fontWeight: "500",
                    marginBottom: 2.5,
                  }}
                >
                  x
                </Text>
              </Pressable>
            </View>
          ),
        }}
      >
        <Slot />
      </ToastProvider>
    </SessionProvider>
  );
}
