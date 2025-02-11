import React from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Switch,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

const DynamicField = ({ field, indexList, dispatch }) => {
  // Handle adding a new field
  const handleAdd = () => {
    // setting const value to check the boolean value of payload
    const initialValue = field.type === "checkbox" ? false : "";
    dispatch({
      type: "ADD NEW FIELD",
      indexList: indexList, // Include indexList for nested structures
      payload: initialValue,
    });
  };

  // Handle removing a field
  const handleRemove = (index) => {
    dispatch({
      type: "REMOVE FIELD",
      indexList: indexList, // Include indexList for nested structures
      index: index,
    });
  };

  return (
    <View style={styles.container}>
      {/* Handling Text and checkbox separately due to react native restriction */}
      <Text style={styles.label}>{field.label}</Text>
      {field.values.map((value, index) => (
        <View key={index} style={styles.dynamicFieldRow}>
          {/* Render a Switch for checkboxes */}
          {field.type === "checkbox" ? (
            <Switch
              value={!!value}
              onValueChange={(newValue) =>
                dispatch({
                  type: "HANDLE DYNAMIC TEXT",
                  indexList: indexList, // Include indexList for nested structures
                  payload: newValue,
                  index: index,
                })
              }
            />
          ) : (
            // Render a TextInput for other input types
            <TextInput
              style={styles.dynamicFieldInput}
              placeholder={field.placeholder}
              value={value}
              onChangeText={(text) =>
                dispatch({
                  type: "HANDLE DYNAMIC TEXT",
                  indexList: indexList, // Include indexList for nested structures
                  payload: text,
                  index: index,
                })
              }
            />
          )}
          {field.values.length > 1 && (
            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => handleRemove(index)}
            >
              <Text style={styles.removeButtonText}>Remove</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
      <Button title="Add Field" onPress={handleAdd} color="#00563A" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    fontWeight: "bold",
    marginBottom: 10,
  },
  dynamicFieldRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  dynamicFieldInput: {
    flex: 1,
    padding: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
  },
  removeButton: {
    marginLeft: 10,
    padding: 8,
    backgroundColor: "red",
    borderRadius: 4,
  },
  removeButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

export default DynamicField;
