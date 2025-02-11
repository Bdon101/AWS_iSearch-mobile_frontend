// Import necessary components from React Native
import React from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Switch,
} from "react-native";

// Function to combine table field names for dynamic tables
const combineTableFieldName = (dynamicT, row, col) => {
  if (dynamicT) {
    return col.name.toLowerCase();
  } else {
    return (
      row[0].toLowerCase() +
      row.slice(1) +
      col.name[0].toUpperCase() +
      col.name.slice(1)
    ).replace(/\(.*\)|[^a-zA-Z]/g, "");
  }
};

const TableField = ({ field, indexList, dispatch }) => {
  // Function to handle adding a new table row, this might need to change depending on how row reducer works
  const handleAdd = () => {
    // Create a new row with default values based on column types to replace indexing
    const newRow = {};
    // Dynamically determining the index of field
    field.columns.forEach((column) => {
      const fieldName = combineTableFieldName(field.dynamicTable, "", column);
      newRow[fieldName] = column.type === "checkbox" ? false : "";
    });

    // Dispatch the action to add a new row
    dispatch({
      type: "ADD NEW TABLE FIELD",
      indexList: indexList, // Ensure nested structures are properly handled
      payload: newRow,
      field: field,
    });
  };

  // Function to handle changes in table fields
  const handleTableChange = (value, fieldName, rowIndex) => {
    dispatch({
      type: "HANDLE DYNAMIC TABLE TEXT",
      indexList: indexList, // Include indexList for nested structures
      fieldName: fieldName,
      index: rowIndex,
      payload: value,
    });
  };

  return (
    <View style={styles.tableContainer}>
      {/* Render table heading */}
      <View style={styles.tableRow}>
        {field.columnHeading ? (
          <Text style={styles.tableHeader}>{field.columnHeading}</Text>
        ) : (
          <Text style={styles.tableHeader} />
        )}
        {field.columns.map((column, colIndex) => (
          <Text style={styles.tableHeader} key={colIndex}>
            {column.name}
          </Text>
        ))}
      </View>

      {/* Render table rows */}
      {field.rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.tableRow}>
          <Text style={styles.tableCell}>{row}</Text>
          {field.columns.map((column, colIndex) => {
            const fieldName = combineTableFieldName(
              field.dynamicTable,
              row,
              column,
            );
            const value = field.dynamicTable
              ? field.values[fieldName][rowIndex]
              : field.values[fieldName];

            return (
              <View key={colIndex} style={styles.tableCell}>
                {column.type === "checkbox" ? (
                  // Render a Switch for checkboxes
                  <Switch
                    value={!!value}
                    onValueChange={(newValue) =>
                      handleTableChange(newValue, fieldName, rowIndex)
                    }
                  />
                ) : (
                  // Render a TextInput for other input types
                  <TextInput
                    style={styles.tableInput}
                    placeholder={column.placeholder}
                    value={value}
                    onChangeText={(text) =>
                      handleTableChange(text, fieldName, rowIndex)
                    }
                  />
                )}
              </View>
            );
          })}
        </View>
      ))}

      {/* Button to add a new row if the table is dynamic */}
      {field.dynamicTable && (
        <Button title="Add Row" onPress={handleAdd} color="#00563A" />
      )}
    </View>
  );
};

// Styles for the component
const styles = StyleSheet.create({
  tableContainer: {
    marginBottom: 20,
  },
  tableRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  tableHeader: {
    fontWeight: "bold",
    flex: 1,
    padding: 10,
  },
  tableCell: {
    flex: 1,
    padding: 5,
    alignItems: "center",
  },
  tableInput: {
    width: "100%",
    padding: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
  },
});

export default TableField;
