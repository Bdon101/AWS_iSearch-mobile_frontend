import React from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

interface TableFieldProps {
  field: any;
  indexList: any[];
  dispatch: React.Dispatch<any>;
}

const TableField: React.FC<TableFieldProps> = ({
  field,
  indexList,
  dispatch,
}) => {
  const handleAdd = () => {
    const newIndex = field.rows.length;
    const newRowName = `Row${newIndex + 1}`;

    dispatch({
      type: "ADD NEW TABLE FIELD",
      indexList: indexList,
      index: newIndex,
      payload: "",
      field: field,
    });

    // Update field values with a new empty entry
    dispatch({
      type: "UPDATE_FIELD_VALUES",
      fieldName: `dynamic_${newRowName}_Column1`,
      payload: "",
    });
  };

  const handleTableChange = (text: string, fieldName: string) => {
    dispatch({
      type: "HANDLE DYNAMIC TABLE TEXT",
      fieldName: fieldName,
      payload: text,
    });
  };

  const combineTableFieldName = (
    dynamicTable: boolean,
    row: any,
    column: any,
  ) => {
    return `${dynamicTable ? "dynamic_" : ""}${row}_${column.name}`;
  };

  return (
    <View style={styles.tableContainer}>
      <View style={styles.tableHeader}>
        <Text style={styles.tableHeaderText}>{field.columnHeading || ""}</Text>
        {field.columns.map((column: any, colIndex: number) => (
          <Text style={styles.columnHeader} key={colIndex}>
            {column.name}
          </Text>
        ))}
      </View>
      {field.rows.map((row: any, rowIndex: number) => (
        <View style={styles.tableRow} key={rowIndex}>
          <Text style={styles.rowHeader}>{row}</Text>
          {field.columns.map((column: any, colIndex: number) => {
            const fieldName = combineTableFieldName(
              field.dynamicTable,
              row,
              column,
            );
            return (
              <TextInput
                key={fieldName}
                style={styles.input}
                value={field.values[fieldName]}
                placeholder={column.placeholder}
                onChangeText={(text) => handleTableChange(text, fieldName)}
              />
            );
          })}
        </View>
      ))}
      {field.dynamicTable && (
        <TouchableOpacity onPress={handleAdd} style={styles.addButton}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  tableContainer: {
    marginTop: 20,
    paddingHorizontal: 20, // Added padding to the left and right
  },
  tableHeader: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#000",
    marginBottom: 10,
  },
  tableHeaderText: {
    flex: 1,
    fontWeight: "bold",
    fontSize: 18,
  },
  columnHeader: {
    flex: 1,
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 16,
  },
  tableRow: {
    flexDirection: "row",
    marginBottom: 15,
    alignItems: "center",
  },
  rowHeader: {
    flex: 1,
    fontWeight: "bold",
    fontSize: 16,
  },
  input: {
    flex: 2,
    borderWidth: 1,
    borderColor: "#000",
    padding: 8,
    borderRadius: 4, // Adds slight rounding to the input edges
    backgroundColor: "#f9f9f9", // Light background color to differentiate input
  },
  addButton: {
    marginTop: 20,
    backgroundColor: "#00563A",
    paddingVertical: 12,
    paddingHorizontal: 30,
    alignItems: "center",
    borderRadius: 4,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default TableField;
