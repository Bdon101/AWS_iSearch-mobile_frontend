import React from "react";
import {
  View,
  TextInput,
  Button,
  TouchableOpacity,
  Text,
  Switch,
  StyleSheet,
} from "react-native";

const DynamicField = ({ field, indexList, dispatch }) => {
  // Function to handle adding a new field
  const handleAdd = () => {
    // Determine the initial value based on the field type
    const initialValue = field.type === "checkbox" ? false : "";
    dispatch({
      type: "ADD NEW FIELD",
      indexList: indexList,
      payload: initialValue,
    });
  };

  // Function to handle removing a field
  const handleRemove = (index) => {
    dispatch({
      type: "REMOVE FIELD",
      indexList: indexList,
      index: index,
    });
  };

  return (
    <View>
      {/* Render the field label */}
      <Text style={styles.label}>{field.label}</Text>
      {field.values.map((value, index) => (
        <View key={index} style={styles.dynamicFieldRow}>
          {field.type === "checkbox" ? (
            // Render a Switch component for checkboxes in React Native
            <Switch
              value={!!value}
              onValueChange={(newValue) =>
                dispatch({
                  type: "HANDLE DYNAMIC TEXT",
                  indexList: indexList,
                  payload: newValue,
                  index: index,
                })
              }
            />
          ) : (
            // Render a TextInput component for other input types
            <TextInput
              style={styles.dynamicFieldInput}
              placeholder={field.placeholder}
              value={value}
              onChangeText={(text) =>
                dispatch({
                  type: "HANDLE DYNAMIC TEXT",
                  indexList: indexList,
                  payload: text,
                  index: index,
                })
              }
            />
          )}
          {field.values.length > 1 && (
            // Render a remove button if there are multiple fields
            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => handleRemove(index)}
            >
              <Text style={styles.removeButtonText}>Remove</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
      {/* Button to add a new field */}
      <Button title="Add Field" onPress={handleAdd} color="#00563A" />
    </View>
  );
};

// Styles for the component
const styles = StyleSheet.create({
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
  },
  label: {
    fontWeight: "bold",
    marginBottom: 5,
  },
});

export default DynamicField;
