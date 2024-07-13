import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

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

const IncidentCard: React.FC<IncidentCardProps> = ({ incident }) => {
  return (
    <TouchableOpacity style={styles.cardContainer}>
      <View style={styles.card}>
        <View style={styles.cardBody}>
          <Text style={styles.cardText}>
            {incident.data.incidentName.length > 24
              ? `${incident.data.incidentName.substring(0, 24)}...`
              : incident.data.incidentName}
          </Text>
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

const styles = StyleSheet.create({
  cardContainer: {
    marginBottom: 16,
    alignItems: "center", // Center the card horizontally
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    width: 300, // Set fixed width for the card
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
