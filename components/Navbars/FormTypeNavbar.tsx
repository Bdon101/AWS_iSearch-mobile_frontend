import React from "react";
import { Octicons, FontAwesome, Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "blue",
        tabBarStyle: {
          backgroundColor: "#B3B2B2",
        },
        tabBarLabelStyle: {
          marginBottom: 5,
        },
      }}
    >
      <Tabs.Screen
        name="allSubmittedForms/[incidentid]"
        options={{
          title: "All Submitted Forms",
          tabBarIcon: ({ color }) => (
            <FontAwesome name="paper-plane" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="mySubmittedForms/[incidentid]"
        options={{
          title: "My Submitted Forms",
          tabBarIcon: ({ color }) => (
            <Octicons name="person" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="mySavedForms/[incidentid]"
        options={{
          title: "My Saved Forms",
          tabBarIcon: ({ color }) => (
            <Ionicons name="save" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
