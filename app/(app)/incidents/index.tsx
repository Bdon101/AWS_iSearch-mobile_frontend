// Incident Page. Display all incident cards
import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
} from "react-native";
import IncidentCard from "../../../components/Incidents/IncidentCard";
import {
  useSession,
  addAuthHeader,
} from "../../../components/Auth/SessionProvider";

// Interface for the Incident data structure
interface Incident {
  id: string;
  data: {
    incidentName: string;
    incidentNumber: string;
    incidentDate: string;
  };
}

// Main component/page for displaying the list of incidents
export default function Index() {
  const [query, setQuery] = useState(""); // State for search query
  const [incidents, setIncidents] = useState<Incident[]>([]); // State for incident data
  const [loading, setLoading] = useState(true);
  const { session, user } = useSession();

  // Swap the x with your ip address in order to run on andriod sim with local host backend
  const API_ENDPOINT =
    Platform.OS === "android"
      ? process.env.EXPO_PUBLIC_API_URL
      : "http://localhost:8000";

  // Fetch incidents data from the server
  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const response = await fetch(`${API_ENDPOINT}/incidents`, {
          method: "GET",
          headers: addAuthHeader(
            {
              "Content-Type": "application/json",
            },
            session,

            // see User type in backend for more information
            user?.stsTokenManager.refreshToken,
          ),
        });
        const data = await response.json();
        if (Array.isArray(data)) {
          setIncidents(data); // Set incident data is response is an array
        } else {
          console.error("Fetched data is not an array:", data);
        }
      } catch (error) {
        console.error("Error fetching incidents:", error);
      } finally {
        setLoading(false); // Sets loading to false after data is fetched
      }
    };

    fetchIncidents();
  }, []);

  // Filter incidents based on search query (name and case number)
  const filteredIncidents = Array.isArray(incidents)
    ? incidents.filter(
        (incident) =>
          incident.data.incidentName
            .toLowerCase()
            .includes(query.toLowerCase()) ||
          incident.data.incidentNumber
            .toLowerCase()
            .includes(query.toLowerCase()),
      )
    : [];

  // Show loading indicator while data is being fetched
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#006CF5" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Incidents</Text>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or case number"
          value={query}
          onChangeText={setQuery}
        />
      </View>
      <FlatList
        data={filteredIncidents}
        renderItem={({ item }) => <IncidentCard incident={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
      <TouchableOpacity
        style={styles.button}
        onPress={() => console.log("Create New Incident")}
      >
        <Text style={styles.buttonText}>Create New Incident</Text>
      </TouchableOpacity>
    </View>
  );
}

// Styles for the page/components
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 16,
    backgroundColor: "#f0f0f0",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
  searchContainer: {
    marginVertical: 16,
    width: "90%",
    alignSelf: "center",
  },
  searchInput: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  list: {
    paddingBottom: 80, // Ensure there's enough space for the button
    alignItems: "center",
  },
  button: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#006CF5",
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
