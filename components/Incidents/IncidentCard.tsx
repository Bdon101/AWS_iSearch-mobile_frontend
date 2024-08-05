import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { router } from "expo-router";
import { useScreen } from "@/components/Navbars/NavbarProvider";

// Interface for the Incident data structure
interface Incident {
  id: string;
  data: {
    incidentName: string;
    incidentNumber: string;
    incidentDate: string;
  };
}

// Props for the IncidentCard component
interface IncidentCardProps {
  incident: Incident;
}

// IncidentCard component to display individual incident details
const IncidentCard: React.FC<IncidentCardProps> = ({ incident }) => {
  const { updateShowForms } = useScreen();

  return (
    <TouchableOpacity
      style={styles.cardContainer}
      onPress={() => {
        updateShowForms(true);
        router.push(`/incidents/allSubmittedForms/${incident.id}`);
      }}
    >
      <View style={styles.card}>
        <View style={styles.cardBody}>
          <Text style={styles.cardText}>{incident.data.incidentName}</Text>
        </View>
        <View style={styles.cardFooter}>
          <Text style={styles.boldText}>Incident Name:</Text>
          <Text style={styles.cardFooterText}>
            {incident.data.incidentName}
          </Text>
          <Text style={styles.boldText}>Incident Number:</Text>
          <Text style={styles.cardFooterText}>
            {incident.data.incidentNumber}
          </Text>
          <Text style={styles.boldText}>Incident Date:</Text>
          <Text style={styles.cardFooterText}>
            {incident.data.incidentDate}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

// Get the full width of the screen
const screenWidth = Dimensions.get("window").width;

// Styles for the incident card component
const styles = StyleSheet.create({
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
    width: screenWidth * 0.8, // Set width to 80% of the screen width
  },
  cardBody: {
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  cardText: {
    fontSize: 16,
    textAlign: "center",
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

export default IncidentCard;
