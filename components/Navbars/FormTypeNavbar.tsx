import React, { Children, useState } from 'react';
import { StyleSheet, FlatList, Platform, Pressable, View, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Octicons, FontAwesome, Ionicons } from '@expo/vector-icons';
import { router, Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs 
        screenOptions={{ tabBarActiveTintColor: 'blue',
                        tabBarStyle: {
                            backgroundColor: "#B3B2B2"},
                        tabBarLabelStyle: {
                            marginBottom: 5
                        }
         }}>
      <Tabs.Screen
        name="allSubmittedForms"
        options={{
          title: 'All Submitted Forms',
          tabBarIcon: ({ color }) => <FontAwesome name="paper-plane" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="mySubmittedForms"
        options={{
          title: 'My Submitted Forms',
          tabBarIcon: ({ color }) => <Octicons name="person" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="mySavedForms"
        options={{
          title: 'My Saved Forms',
          tabBarIcon: ({ color }) => <Ionicons name="save" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
