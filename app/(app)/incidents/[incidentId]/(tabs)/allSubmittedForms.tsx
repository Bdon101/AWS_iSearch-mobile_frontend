import React, { useState, useEffect } from "react";
import { View, StyleSheet, ActivityIndicator, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { addAuthHeader, useSession } from "@/components/Auth/SessionProvider";
import FormSearchBar from "@/components/Forms/FormSearchBar";

// Page that display all submitted forms for an incident
const AllSubmittedForms = () => {
  const { incidentId } = useLocalSearchParams();
  const { session, user } = useSession();
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error] = useState(null);

  // Effect to fetch the user's saved forms when the component mounts or when incidentId/session changes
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

export default AllSubmittedForms;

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
