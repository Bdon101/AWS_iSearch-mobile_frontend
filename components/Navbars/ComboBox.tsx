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

const ComboBox: React.FC<ComboBoxProps> = ({ searchQuery, setSearchQuery }) => {
  return (
    // ComboBox container
    <View style={styles.container}>
      <Ionicons name="search" size={20} color="white" />
      <TextInput
        style={styles.input}
        // When search is empty, show placeholder text
        placeholder="Search forms..."
        placeholderTextColor="rgba(255, 255, 255, 0.7)"
        // Value inside search is searchQuery
        value={searchQuery}
        // If text changes, update searchQuery
        onChangeText={setSearchQuery}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  // Search bar
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 8,
    padding: 10,
    margin: 20,
  },
  // Text
  input: {
    color: "white",
    marginLeft: 10,
    flex: 1,
  },
});

export default ComboBox;
