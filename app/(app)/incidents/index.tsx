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
import { useSession } from "../../../components/Auth/SessionProvider";
import { useRouter } from "expo-router";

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
  const [query, setQuery] = useState("");
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const { session } = useSession();
  const router = useRouter(); // Hook for navigation

  const API_ENDPOINT =
    Platform.OS === "android"
      ? process.env.EXPO_PUBLIC_API_URL
      : "http://localhost:8000";

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        console.log("Session Token:", session);
        const response = await fetch(`${API_ENDPOINT}/incidents`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session}`, // Include the token in the Authorization header
          },
        });

        const data = await response.json();

        if (Array.isArray(data)) {
          console.log(
            "Incident IDs:",
            data.map((incident) => incident.id),
          );
          setIncidents(data);
        } else {
          console.error("Fetched data is not an array:", data);
        }
      } catch (error) {
        console.error("Error fetching incidents:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchIncidents();
  }, [API_ENDPOINT, session]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#006CF5" />
      </View>
    );
  }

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
        renderItem={({ item }) => (
          <IncidentCard
            incident={item}
            onPress={() => {
              console.log(
                "Navigating to AllSubmittedForms with incidentId:",
                item.id,
              );
              router.push(`/incidents/allSubmittedForms/${item.id}`);
            }} // Navigate to AllSubmittedForms with the incident ID
          />
        )}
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
    paddingBottom: 80,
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
