import React, { useState, useEffect } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  ScrollView,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import FormCard from "@/components/Forms/FormCard";

const FormSearchBar = ({ data }) => {
  console.log("FormSearchBar rendered with data:", data);

  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("id");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [filteredForms, setFilteredForms] = useState(data);

  const handleSearchAndSort = () => {
    console.log("handleSearchAndSort triggered");
    const filteredData = data
      .filter((item) => {
        console.log("Filtering item data:", item.data);

        // If `author` is an array, join it into a string
        const author = Array.isArray(item.data.author)
          ? item.data.author.join(" ").toLowerCase()
          : item.data.author
            ? item.data.author.toLowerCase()
            : "";

        const title = item.data?.title ? item.data.title.toLowerCase() : "";
        const key = item.data?.key ? item.data.key.toLowerCase() : "";

        console.log("Processed author, title, key:", author, title, key);

        // Check if any of the fields match the search query
        return (
          author.includes(searchQuery.toLowerCase()) ||
          title.includes(searchQuery.toLowerCase()) ||
          key.includes(searchQuery.toLowerCase())
        );
      })
      .sort((a, b) => {
        let valueA = "";
        let valueB = "";

        // Handle sorting based on the sort option
        if (sortOption === "id") {
          // Sort by the `key` field when `id` is selected
          valueA = a.data?.key ? a.data.key.toLowerCase() : "";
          valueB = b.data?.key ? b.data.key.toLowerCase() : "";
        } else {
          // General case for other fields
          valueA = Array.isArray(a.data[sortOption])
            ? a.data[sortOption].join(" ").toLowerCase()
            : a.data?.[sortOption]
              ? a.data[sortOption].toLowerCase()
              : "";

          valueB = Array.isArray(b.data[sortOption])
            ? b.data[sortOption].join(" ").toLowerCase()
            : b.data?.[sortOption]
              ? b.data[sortOption].toLowerCase()
              : "";
        }

        console.log("Sorting items:", valueA, valueB);

        // Sort in ascending or descending order
        if (sortOrder === "asc") {
          return valueA.localeCompare(valueB);
        } else {
          return valueB.localeCompare(valueA);
        }
      });

    console.log("Filtered and sorted data:", filteredData);
    setFilteredForms(filteredData);
  };

  useEffect(() => {
    console.log("Search query, sort option, or sort order changed");
    handleSearchAndSort();
  }, [searchQuery, sortOption, sortOrder, data]);

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by author, title, or ID..."
          value={searchQuery}
          onChangeText={(text) => {
            console.log("Search query updated:", text);
            setSearchQuery(text);
          }}
        />
        <TouchableOpacity
          style={styles.sortButton}
          onPress={() => {
            const newOrder = sortOrder === "asc" ? "desc" : "asc";
            console.log("Sort order updated:", newOrder);
            setSortOrder(newOrder);
          }}
        >
          <Ionicons
            name={sortOrder === "asc" ? "arrow-up" : "arrow-down"}
            size={20}
            color="black"
          />
          <Text style={styles.sortButtonText}>
            Sort {sortOrder === "asc" ? "Ascending" : "Descending"}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.sortOptions}>
        <TouchableOpacity
          onPress={() => {
            console.log("Sort option set to ID");
            setSortOption("id");
          }}
        >
          <Text
            style={[
              styles.sortOptionText,
              sortOption === "id" && styles.activeSort,
            ]}
          >
            ID
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            console.log("Sort option set to Author");
            setSortOption("author");
          }}
        >
          <Text
            style={[
              styles.sortOptionText,
              sortOption === "author" && styles.activeSort,
            ]}
          >
            Author
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            console.log("Sort option set to Time");
            setSortOption("time");
          }}
        >
          <Text
            style={[
              styles.sortOptionText,
              sortOption === "time" && styles.activeSort,
            ]}
          >
            Time
          </Text>
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {filteredForms.length > 0 ? (
          filteredForms.map((form) => (
            <FormCard
              key={form.id}
              title={form.data.key}
              subtitle={form.data.title}
              author={form.data.author}
              time={form.data.time}
            />
          ))
        ) : (
          <Text>No forms found for this incident.</Text>
        )}
      </ScrollView>
    </View>
  );
};

export default FormSearchBar;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  searchContainer: {
    flexDirection: "row",
    padding: 10,
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  searchInput: {
    flex: 1,
    height: 40,
    borderColor: "#DDD",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
  },
  sortButton: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 10,
  },
  sortButtonText: {
    marginLeft: 5,
  },
  sortOptions: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    backgroundColor: "#FFFFFF",
  },
  sortOptionText: {
    fontSize: 16,
    color: "#333",
  },
  activeSort: {
    fontWeight: "bold",
    color: "#00462A",
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: "center",
    padding: 20,
  },
});
