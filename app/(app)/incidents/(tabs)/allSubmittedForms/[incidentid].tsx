import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useSession } from "../../../../../components/Auth/SessionProvider";
import Form from "../../../../../components/Forms/Form"; // Adjust the path to where FormCard is located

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

const AllSubmittedForms: React.FC = () => {
  const params = useLocalSearchParams(); // Get the route params
  const { incidentid } = params;
  const { session } = useSession();
  const [forms, setForms] = useState<FormData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error] = useState(null);

  console.log("the route id is:", incidentid);

  useEffect(() => {
    const fetchForms = async () => {
      try {
        console.log("Token being used for fetch:", session);
        console.log(
          `Fetching URL: ${process.env.EXPO_PUBLIC_API_URL}/incidents/${incidentid}/forms`,
        );

        const response = await fetch(
          `${process.env.EXPO_PUBLIC_API_URL}/incidents/${incidentid}/forms`,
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
            setForms([]);
          } else {
            throw new Error(
              `Failed to fetch forms with status: ${response.status}`,
            );
          }
        } else {
          const data = await response.json();
          setForms(data);
        }
      } catch (error) {
        console.error("Error fetching forms:", error);
        return error;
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
            <Form
              key={form.id}
              title={form.data.key}
              subtitle={form.data.title} // Adjust based on actual form data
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
});
