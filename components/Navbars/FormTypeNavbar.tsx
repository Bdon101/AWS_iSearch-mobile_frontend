import React from "react";
import { Octicons, FontAwesome, Ionicons, Entypo } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "blue",
        tabBarInactiveTintColor: "#000000",
        headerShown: false,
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
            <Entypo name="archive" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="mySubmittedForms/[incidentid]"
        options={{
          title: "My Submitted Forms",
          tabBarIcon: ({ color }) => (
            <Entypo name="documents" size={24} color="black" />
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
