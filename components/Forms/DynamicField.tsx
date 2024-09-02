import React from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

interface DynamicFieldProps {
  field: any;
  indexList: any[];
  dispatch: React.Dispatch<any>;
}

const DynamicField: React.FC<DynamicFieldProps> = ({
  field,
  indexList,
  dispatch,
}) => {
  const handleAdd = () => {
    dispatch({
      type: "ADD NEW FIELD",
      indexList: indexList,
      payload: "",
    });
    console.log(field.values);
  };

  const handleInputChange = (text: string, index: number) => {
    dispatch({
      type: "HANDLE DYNAMIC TEXT",
      indexList: indexList,
      payload: text,
      index: index,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{field.label}</Text>
      {field.values.map((value: string, index: number) => (
        <View key={index} style={styles.inputGroup}>
          <TextInput
            style={[
              styles.input,
              field.values.length > 1 ? styles.inputWithMultipleValues : null,
            ]}
            placeholder={field.placeholder}
            value={value}
            onChangeText={(text) => handleInputChange(text, index)}
          />
          {field.values.length > 1 && (
            <TouchableOpacity
              style={styles.removeButton}
              onPress={() =>
                dispatch({
                  type: "REMOVE FIELD",
                  indexList: indexList,
                  index: index,
                })
              }
            >
              <Text style={styles.removeButtonText}>Remove</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
      <View style={styles.addButtonContainer}>
        <TouchableOpacity onPress={handleAdd} style={styles.addButton}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    paddingHorizontal: 20, // Add padding for better spacing on the screen
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  inputGroup: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#000",
    padding: 8,
    borderRadius: 4, // Slight rounding to the input edges
    backgroundColor: "#f9f9f9", // Light background color
  },
  inputWithMultipleValues: {
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
  },
  removeButton: {
    backgroundColor: "#ff4d4d",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
    marginLeft: 5,
  },
  removeButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  addButtonContainer: {
    marginTop: 10,
    alignItems: "center",
  },
  addButton: {
    backgroundColor: "#00563A",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 4,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default DynamicField;
