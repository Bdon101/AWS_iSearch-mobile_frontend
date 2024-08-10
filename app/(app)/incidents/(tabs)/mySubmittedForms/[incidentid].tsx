import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet, Dimensions } from "react-native";
import { useRoute, RouteProp } from "@react-navigation/native";
import { useSession } from "../../../../../components/Auth/SessionProvider";
import Form from "../../../../../components/Forms/Form"; // Adjust the path to where FormCard is located

// Define the type for your route params
interface MySubmittedFormsRouteParams {
  incidentid: string;
}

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

const MySubmittedForms: React.FC = () => {
  const { params } =
    useRoute<RouteProp<{ params: MySubmittedFormsRouteParams }, "params">>();
  const { incidentid } = params; // Extract the actual incident ID from params

  const { session } = useSession();
  const [forms, setForms] = useState<FormData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error] = useState(null);

  useEffect(() => {
    const fetchForms = async () => {
      try {
        console.log("triggered");
        const response = await fetch(
          `${process.env.EXPO_PUBLIC_API_URL}/user-submitted/${incidentid}/forms`, // Use the incident ID from params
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
        console.log(error);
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
    return <Text>{error}</Text>;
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
});
