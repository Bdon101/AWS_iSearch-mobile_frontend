import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { addAuthHeader, useSession } from "@/components/Auth/SessionProvider";
import FormCard from "@/components/Forms/FormCard"; // Adjust the path to where FormCard is located
import { FormData } from "@/types/FormData"; // Import the FormData interface from types/FormData

// Component to display all submitted forms for a specific incident
const AllSubmittedForms: React.FC = () => {
  const { incidentId } = useLocalSearchParams(); // Get the route params
  const { session, user } = useSession();
  const [forms, setForms] = useState<FormData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error] = useState(null);

  // Effect to fetch forms data when the component mounts or when incidentId/session changes
  useEffect(() => {
    const fetchForms = async () => {
      try {
        const response = await fetch(
          `${process.env.EXPO_PUBLIC_API_URL}/incidents/${incidentId}/forms`,
          {
            method: "GET",
            headers: addAuthHeader(
              {
                "Content-Type": "application/json",
              },
              session,
              user?.stsTokenManager.refreshToken,
            ),
          },
        );

        if (!response.ok) {
          if (response.status === 404) {
            setForms([]); // If no forms are found, set an empty array
          } else {
            // TODO: Handle Revoked token error if it happens because user dependency changed
          }
        } else {
          const data = await response.json();
          setForms(data); // Update state with the fetched forms
        }
      } catch (error) {
        console.error("Error fetching forms:", error);
        return error;
      } finally {
        setLoading(false);
      }
    };

    fetchForms();
  }, [incidentId, session, user]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#00462A" />
      </View>
    );
  }

  if (error) {
    return <Text>Error: {error}</Text>;
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {forms.length > 0 ? (
          forms.map((form) => (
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

export default AllSubmittedForms;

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
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
