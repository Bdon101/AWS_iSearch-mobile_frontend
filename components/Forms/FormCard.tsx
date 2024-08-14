import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";

interface FormCardProps {
  title: string;
  subtitle: string;
  author: string;
  time: string;
}

const FormCard: React.FC<FormCardProps> = ({
  title,
  subtitle,
  author,
  time,
}) => {
  const MAX_CHARACTERS_PER_LINE = 30;
  const lines = [];
  let currentLine = "";

  // Process each word and add it to the current line if it fits
  subtitle.split(" ").forEach((word: string) => {
    if (currentLine.length + word.length + 1 <= MAX_CHARACTERS_PER_LINE) {
      currentLine += (currentLine.length > 0 ? " " : "") + word;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  });

  // Push the remaining text in the last line
  if (currentLine.length > 0) {
    lines.push(currentLine);
  }

  return (
    <TouchableOpacity style={styles.cardContainer}>
      <View style={styles.card}>
        <View style={styles.cardBody}>
          <Text style={styles.cardText}>{title}</Text>
          {/* Render the subtitle lines */}
          {lines.map((line, index) => (
            <Text key={index} style={styles.cardSubtitle}>
              {line}
            </Text>
          ))}
        </View>
        <View style={styles.cardFooter}>
          <Text style={styles.boldText}>Author: {author}</Text>
          <Text style={styles.boldText}>Time: {time}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default FormCard;

const screenWidth = Dimensions.get("window").width;

const styles = StyleSheet.create({
  cardContainer: {
    marginBottom: 16,
    alignItems: "center",
  },
  card: {
    backgroundColor: "#003021",
    borderRadius: 10,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    width: screenWidth * 0.85,
    borderColor: "#ccc",
    borderWidth: 1,
  },
  cardBody: {
    padding: 16,
    backgroundColor: "#ffffff",
  },
  cardText: {
    fontSize: 18,
    textAlign: "center",
    fontWeight: "600",
    color: "#003021",
    flexWrap: "wrap",
    marginBottom: 5,
  },
  cardSubtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#555",
    marginTop: 5,
    textDecorationLine: "underline",
    flexWrap: "wrap",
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
