import React from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

// Define properties for the ComboBox
interface ComboBoxProps {
  // Current search input value
  searchQuery: string;
  // Fucntion to update the state of searchQuery
  setSearchQuery: (query: string) => void;
}

