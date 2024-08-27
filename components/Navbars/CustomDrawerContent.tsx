import React, { useState } from "react";
import { router } from "expo-router";
import { SafeAreaView, Text, TouchableOpacity, StyleSheet } from "react-native";

import { useToast } from "react-native-toast-notifications";
import { useSession } from "@/components/Auth/SessionProvider";
import { useScreen } from "@/components/Navbars/NavbarProvider";

import FormHeader from "@/components/Forms/CollapsibleFormList";
import ComboBox from "./ComboBox";

// custom content for the incident navigation drawer
export function CustomDrawerContent() {
  const { signOut, user } = useSession();
  const toast = useToast();
  const { showForms } = useScreen();

  // Manage search query state
  const [searchQuery, setSearchQuery] = useState("");

  // sign out logic
  const handleSubmit = async (type: "signOut") => {
    let res: string = "Failed";
    if (type === "signOut" && user) {
      res = await signOut(user.uid);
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
    <SafeAreaView
      style={{ flex: 1, backgroundColor: custColors.standardGreen }}
    >
      
      
      {/* Combobox comp. */}
      <ComboBox
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Collapsible Form Drawer Navigator */}
      {showForms && <FormHeader searchQuery={searchQuery} />}

      {/* sign out button at the bottom of the drawer */}
      <TouchableOpacity
        style={styles.signOutButton}
        onPress={() => handleSubmit("signOut")}
      >
        <Text style={styles.drawerLable}>Sign Out</Text>
      </TouchableOpacity>
    </SafeAreaView>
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
    fontSize: 16,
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
