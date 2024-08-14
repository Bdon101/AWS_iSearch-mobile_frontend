import React from "react";
import { Octicons, FontAwesome, Ionicons } from "@expo/vector-icons";
import { Text, Dimensions } from "react-native";
import { Tabs, useLocalSearchParams } from "expo-router";

// Interface to define the props structure for CustomTabLabel component
interface CustomTabLabelProps {
  label: string;
}

// CustomTabLabel component to render tab labels
function CustomTabLabel({ label }: CustomTabLabelProps) {
  return (
    <Text style={{ textAlign: "center", fontSize: 12, color: "#002010" }}>
      {label}
    </Text>
  );
}

export default function TabLayout() {
  const screenHeight = Dimensions.get("window").height;
  const { incidentId } = useLocalSearchParams(); // Get the incident ID from the route params

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#00462A",
        tabBarInactiveTintColor: "#000",
        tabBarStyle: {
          backgroundColor: "#F5F5F5",
          paddingVertical: 10,
          height: screenHeight * 0.11, // 11% of the screen height
          borderTopColor: "#ccc",
        },
        tabBarLabelStyle: {
          fontSize: 12,
          textAlign: "center",
          flexWrap: "wrap",
        },
      }}
    >
      <Tabs.Screen
        name="allSubmittedForms"
        initialParams={{ incidentId }} // Pass the incidentId as initial params directly here
        options={{
          title: "All Submitted Forms",
          tabBarIcon: ({ color }) => (
            <FontAwesome name="paper-plane" size={24} color={color} />
          ),
          tabBarLabel: () => <CustomTabLabel label={"All Submitted\nForms"} />,
        }}
      />
      <Tabs.Screen
        name="mySubmittedForms"
        initialParams={{ incidentId }} // Pass the incidentId as initial params directly here
        options={{
          title: "My Submitted Forms",
          tabBarIcon: ({ color }) => (
            <Octicons name="person" size={24} color={color} />
          ),
          tabBarLabel: () => <CustomTabLabel label={"My Submitted\nForms"} />,
        }}
      />
      <Tabs.Screen
        name="mySavedForms"
        initialParams={{ incidentId }} // Pass the incidentId as initial params directly here
        options={{
          title: "My Saved Forms",
          tabBarIcon: ({ color }) => (
            <Ionicons name="save" size={24} color={color} />
          ),
          tabBarLabel: () => <CustomTabLabel label={"My Saved\nForms"} />,
        }}
      />
    </Tabs>
  );
}
