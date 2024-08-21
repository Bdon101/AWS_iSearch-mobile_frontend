import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { addAuthHeader, useSession } from "@/components/Auth/SessionProvider";
import { useLocalSearchParams } from "expo-router";
import { FormData } from "@/types/FormData"; // Import the FormData interface from types/FormData
import FormSearchBar from "@/components/Forms/FormSearchBar";

// Page that display the forms submitted by the user for a specific incident
const MySubmittedForms: React.FC = () => {
  const { incidentId } = useLocalSearchParams(); // Extract the actual incident ID from params
  const { session, user } = useSession();
  const [forms, setForms] = useState<FormData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error] = useState(null);

  // Effect to fetch the user's submitted forms when the component mounts or when incidentId/session changes
  useEffect(() => {
    const fetchForms = async () => {
      try {
        const response = await fetch(
          `${process.env.EXPO_PUBLIC_API_URL}/user-submitted/${incidentId}/forms`, // Use the incident ID from params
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
      <FormSearchBar data={forms} />
    </View>
  );
};

export default MySubmittedForms;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
