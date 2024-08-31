import React from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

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
  let index1 = 0;

  const handleAdd = () => {
    index1++;
    dispatch({
      type: "ADD NEW TABLE FIELD",
      indexList: indexList,
      index: index1,
      payload: field.type === "checkbox" ? false : "",
      field: field,
    });
    index1 = 0; //shouldn't ever cause a problem
  };

  const handleTableChange = (e: any, fieldName: string, index: number) => {
    dispatch({
      type: "HANDLE DYNAMIC TABLE TEXT",
      indexList: indexList,
      fieldName: fieldName,
      index: index,
      payload: e.target.type === "checkbox" ? e.target.checked : e.target.value,
    });
  };

  const combineTableFieldName = (
    dynamicTable: boolean,
    row: any,
    column: any,
  ) => {
    // Implement this function according to your logic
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
            index1 = rowIndex;
            return (
              <TextInput
                key={JSON.stringify(column)}
                style={styles.input}
                value={
                  field.dynamicTable
                    ? field.values[fieldName][index1]
                    : field.values[fieldName]
                }
                placeholder={column.placeholder}
                onChangeText={(text) =>
                  handleTableChange(
                    { target: { value: text, type: column.type } },
                    fieldName,
                    rowIndex,
                  )
                }
              />
            );
          })}
        </View>
      ))}
      {field.dynamicTable && (
        <Button title="Add" onPress={handleAdd} color="#00563A" />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  tableContainer: {
    marginTop: 20,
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
  },
  columnHeader: {
    flex: 1,
    fontWeight: "bold",
  },
  tableRow: {
    flexDirection: "row",
    marginBottom: 10,
  },
  rowHeader: {
    flex: 1,
    fontWeight: "bold",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#000",
    padding: 8,
  },
});

export default TableField;
