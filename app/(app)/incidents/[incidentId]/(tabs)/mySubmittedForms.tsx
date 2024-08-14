import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import { useSession } from "../../../../../components/Auth/SessionProvider";
import FormCard from "../../../../../components/Forms/FormCard"; // Adjust the path to where FormCard is located
import { useLocalSearchParams } from "expo-router";

// Interface definition for the structure of form data
interface FormData {
  id: string;
  key: string;
  data: {
    key: string;
    title: string;
    author: string;
    time: string;
  };
}

// Component to display the forms submitted by the user for a specific incident
const MySubmittedForms: React.FC = () => {
  const { incidentId } = useLocalSearchParams(); // Extract the actual incident ID from params
  const { session } = useSession();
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
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session}`,
            },
          },
        );

        if (!response.ok) {
          if (response.status === 404) {
            setForms([]); // If no forms are found, set an empty array
          } else {
            throw new Error(
              `Failed to fetch forms with status: ${response.status}`,
            );
          }
        } else {
          const data = await response.json();
          setForms(data); // Update state with the fetched forms
        }
      } catch (error) {
        console.log(error);
        return error;
      } finally {
        setLoading(false);
      }
    };

    fetchForms();
  }, [incidentId, session]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#00462A" />
      </View>
    );
  }

  if (error) {
    return <Text>{error}</Text>;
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
          <Text>No forms in this incident were submitted by you.</Text>
        )}
      </ScrollView>
    </View>
  );
};

export default MySubmittedForms;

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
  boldText: {
    fontWeight: "bold",
    color: "white",
    marginTop: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
