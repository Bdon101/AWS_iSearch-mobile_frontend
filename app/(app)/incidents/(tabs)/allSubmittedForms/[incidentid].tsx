import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet, Dimensions } from "react-native";
import { useLocalSearchParams } from "expo-router";  // or use expo-router's hook if you are using that
import { useSession } from "../../../../../components/Auth/SessionProvider"; // Adjust the import path accordingly

const AllSubmittedForms = () => {
  const params = useLocalSearchParams(); // Get the route params
  const { incidentid } = params;
  const { session } = useSession(); // Assuming you have a session context or provider
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  console.log("the route id is:", incidentid);

  useEffect(() => {
    const fetchForms = async () => {
      try {
        console.log("Token being used for fetch:", session);

        console.log(
          `Fetching URL: http://192.168.0.220:8000/incidents/${incidentid}/forms`,
        );

        const response = await fetch(
          `http://192.168.0.220:8000/incidents/${incidentid}/forms`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session}`, // Include the token in the Authorization header
            },
          },
        );

        if (!response.ok) {
          console.error("Response status:", response.status);
          throw new Error(
            `Failed to fetch forms with status: ${response.status}`,
          );
        }

        const data = await response.json();
        setForms(data);
      } catch (error) {
        console.error("Error fetching forms:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchForms();
  }, [incidentid, session]);

  if (loading) {
    return <Text>Loading...</Text>;
  }

  if (error) {
    return <Text>Error: {error}</Text>;
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {forms.length > 0 ? (
          forms.map((form) => (
            <View key={form.id} style={styles.cardContainer}>
              <View style={styles.card}>
                <View style={styles.cardBody}>
                  <Text style={styles.cardText}>{form.data.key}</Text>
                  <Text style={styles.cardSubtitle}>{form.data.title}</Text>
                </View>
                <View style={styles.cardFooter}>
                  <Text style={styles.boldText}>Author:  {form.data.author}</Text>
                  <Text style={styles.boldText}>Time:  {form.data.time}</Text>
                </View>
              </View>
            </View>
          ))
        ) : (
          <Text>No forms found for this incident.</Text>
        )}
      </ScrollView>
    </View>
  );
};

export default AllSubmittedForms;

const screenWidth = Dimensions.get("window").width;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: "center",
    padding: 20,
  },
  cardContainer: {
    marginBottom: 16,
    alignItems: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    width: screenWidth * 0.8,
  },
  cardBody: {
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  cardText: {
    fontSize: 16,
    textAlign: "center",
    fontWeight: "bold",
  },
  cardSubtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#555",
  },
  cardFooter: {
    backgroundColor: "#003021",
    padding: 16,
  },
  cardFooterText: {
    color: "white",
    marginBottom: 8,
  },
  boldText: {
    fontWeight: "bold",
    color: "white",
    marginTop: 8,
  },
});
