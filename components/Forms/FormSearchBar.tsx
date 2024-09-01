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
import { FormData } from "@/types/FormData";

// Declare Prop to handle data expecting any type problem
interface FormSearchBarProps {
  data: FormData[]; // Expect an array of FormData objects
}

// Component that search and sort form datas with different options, and display form datas in form cards
const FormSearchBar: React.FC<FormSearchBarProps> = ({ data }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState<keyof FormData["data"]>("key");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [filteredForms, setFilteredForms] = useState<FormData[]>(data);

  // Function to handle both searching and sorting
  const handleSearchAndSort = () => {
    // Filter the forms based on the search query
    const filteredData = data
      .filter((item) => {
        // If `author` is an array, compare each author individually
        const author = Array.isArray(item.data.author)
          ? item.data.author.some((auth) =>
              auth.toLowerCase().includes(searchQuery.toLowerCase()),
            )
          : item.data.author
            ? item.data.author.toLowerCase()
            : ""; // Fallback to empty string if author is not available

        // Convert title and key to lower case and empty string if not available
        const title = item.data.title ? item.data.title.toLowerCase() : "";
        const key = item.data.key ? item.data.key.toLowerCase() : "";

        return (
          author ||
          title.includes(searchQuery.toLowerCase()) ||
          key.includes(searchQuery.toLowerCase())
        );
      })
      .sort((a, b) => {
        // Variables to hold the values that will be compared
        let valueA = "";
        let valueB = "";

        if (sortOption === "key") {
          valueA = a.data.key.toLowerCase();
          valueB = b.data.key.toLowerCase();
        } else {
          // Handle sorting by author, title, or time
          valueA = Array.isArray(a.data[sortOption])
            ? a.data[sortOption].join(" ").toLowerCase()
            : a.data[sortOption]?.toLowerCase() || "";

          valueB = Array.isArray(b.data[sortOption])
            ? b.data[sortOption].join(" ").toLowerCase()
            : b.data[sortOption]?.toLowerCase() || "";
        }

        if (sortOrder === "asc") {
          return valueA.localeCompare(valueB);
        } else {
          return valueB.localeCompare(valueA);
        }
      });

    // Update the state with the filtered and sorted forms
    setFilteredForms(filteredData);
  };

  // useEffect to trigger search and sort when searchQuery, sortOption, sortOrder, or data changes
  useEffect(() => {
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
            setSearchQuery(text); // Update search query state when the user types in the input
          }}
        />
        <TouchableOpacity
          style={styles.sortButton}
          onPress={() => {
            const newOrder = sortOrder === "asc" ? "desc" : "asc";
            setSortOrder(newOrder); // Update the sort order state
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
        <Text style={styles.sortByLabel}>Sort by:</Text>
        <TouchableOpacity
          onPress={() => {
            setSortOption("key"); // Set sort option to ID
          }}
        >
          <Text
            style={[
              styles.sortOptionText,
              sortOption === "key" && styles.activeSort,
            ]}
          >
            ID
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setSortOption("author"); // Set sort option to Author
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
            setSortOption("timestamp"); // Set sort option to Time
          }}
        >
          <Text
            style={[
              styles.sortOptionText,
              sortOption === "timestamp" && styles.activeSort,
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
              time={form.data.timestamp}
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
  sortByLabel: {
    fontSize: 16,
    fontWeight: "bold",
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
