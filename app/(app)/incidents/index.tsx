import { addAuthHeader, useSession } from "@/components/Auth/SessionProvider";
import IncidentCard from "@/components/Incidents/IncidentCard";
import { Incident } from "@/types/Incident";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Toast } from "react-native-toast-notifications";

// Main component to display a list of incidents
export default function Index() {
  const [query, setQuery] = useState("");
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const { session, user } = useSession();
  const router = useRouter();

  // Fetch incidents data from API when the component mounts or session changes
  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const response = await fetch(
          `${process.env.EXPO_PUBLIC_API_URL}/incidents`,
          {
            method: "GET",
            headers: addAuthHeader(
              {
                "Content-Type": "application/json",
              },
              session,
              user?.stsTokenManager.refreshToken, // see the user object in SessionProvider.tsx for more info
            ),
          },
        );

        const data = await response.json();

        if (!response.ok) {
          Toast.show(data.error, { type: "danger" });
          console.log(data.error);
        }

        setIncidents(data);
      } catch (error) {
        console.error("Error fetching incidents:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchIncidents();
  }, [session, user]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#00462A" />
      </View>
    );
  }

  // Filter incidents based on search query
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
          onChangeText={setQuery} // Update query state on input change
        />
      </View>
      <FlatList
        data={filteredIncidents} // Data to render in the list
        renderItem={({ item }) => (
          <IncidentCard
            incident={item}
            onPress={() => {
              router.push({
                pathname: "/incidents/[incidentId]/(tabs)/allSubmittedForms",
                params: { incidentId: item.id }, // Pass the incidentId dynamically
              });
            }}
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
