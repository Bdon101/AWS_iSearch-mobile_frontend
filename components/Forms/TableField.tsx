import React from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Switch,
} from "react-native";

// Function to generate field names based on whether the table is dynamic
const combineTableFieldName = (dynamicT, row, col) => {
  if (dynamicT) {
    // For dynamic tables, use the column name (lowercased and spaces removed)
    return col.name.replace(/\s+/g, "").toLowerCase();
  } else {
    // For static tables, combine row and column names to create a unique field name
    return (
      row[0].toLowerCase() +
      row.slice(1) +
      col.name[0].toUpperCase() +
      col.name.slice(1)
    ).replace(/\(.*\)|[^a-zA-Z]/g, "");
  }
};

// TableField component definition
const TableField = ({ field, indexList, dispatch }) => {
  // Function to handle adding a new row to the table
  const handleAdd = () => {
    // Create an object to hold initial values for the new row
    const initialValue = {};
    field.columns.forEach((column) => {
      // Generate a field name for each column
      const fieldName = combineTableFieldName(field.dynamicTable, "", column);
      // Set the initial value based on the column type
      initialValue[fieldName] = column.type === "checkbox" ? false : "";
    });
    // Dispatch an action to add the new row with the initial values
    dispatch({
      type: "ADD NEW TABLE FIELD",
      indexList: indexList,
      payload: initialValue,
      field: field,
    });
  };

  // Function to handle changes in table fields (cells)
  const handleTableChange = (value, fieldName, index) => {
    // Dispatch an action to update the value in the field
    dispatch({
      type: "HANDLE DYNAMIC TABLE TEXT",
      indexList: indexList,
      fieldName: fieldName,
      index: index,
      payload: value,
    });
  };

  return (
    <View style={styles.tableContainer}>
      {/* Render table header */}
      <View style={styles.tableRow}>
        {field.columnHeading ? (
          // If there's a column heading, display it
          <Text style={styles.tableHeader}>{field.columnHeading}</Text>
        ) : (
          // Otherwise, render an empty header cell
          <Text style={styles.tableHeader} />
        )}
        {/* Render column names */}
        {field.columns.map((column, colIndex) => (
          <Text style={styles.tableHeader} key={colIndex}>
            {column.name}
          </Text>
        ))}
      </View>

      {/* Render table rows */}
      {field.rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.tableRow}>
          {/* Display the row identifier */}
          <Text style={styles.tableCell}>{row}</Text>
          {/* Render cells for each column in the row */}
          {field.columns.map((column, colIndex) => {
            // Generate the field name for the cell
            const fieldName = combineTableFieldName(
              field.dynamicTable,
              row,
              column
            );
            // Get the current value of the cell
            const value = field.dynamicTable
              ? field.values[fieldName][rowIndex]
              : field.values[fieldName];

            return (
              <View key={colIndex} style={styles.tableCell}>
                {column.type === "checkbox" ? (
                  // Render a Switch component for checkboxes
                  <Switch
                    value={!!value} // Ensure the value is a boolean
                    onValueChange={(newValue) =>
                      handleTableChange(newValue, fieldName, rowIndex)
                    }
                  />
                ) : (
                  // Render a TextInput component for other input types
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

      {/* If the table is dynamic, render a button to add new rows */}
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