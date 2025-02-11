import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface DropdownItem {
  title: string;
  path: string;
}

const dropdownGroups: { [key: string]: DropdownItem[] } = {
  "Check-in and Briefing": [
    { title: "General Briefing - Generic Incident (SAR 100)", path: "SAR100" },
    { title: "General Briefing - Missing Person (SAR 100A)", path: "SAR100A" },
    { title: "Individual Availability Assignment (SAR 131)", path: "SAR131" },
    { title: "Agency Check In List (ICS 211A)", path: "ICS211A" },
    { title: "Check In List (ICS 211B)", path: "ICS211B" },
  ],
  Assignment: [
    { title: "Team Assignment (SAR 104)", path: "SAR104" },
    { title: "Assignment List (ICS 204)", path: "ICS204" },
  ],
  Debriefing: [
    { title: "Team Debriefing (SAR 110)", path: "SAR110" },
    { title: "Team Debriefing - Dog Supplement (SAR 111)", path: "SAR111" },
    {
      title: "Team Debriefing - Area Search Supplement (SAR 112)",
      path: "SAR112",
    },
    {
      title: "Team Debriefing - Equestrian Supplement (SAR 113)",
      path: "SAR113",
    },
    {
      title: "Team Debriefing - Tracking Team Supplement (SAR 115)",
      path: "SAR115",
    },
    {
      title: "Team Debriefing - Hasty Search Supplement (SAR 116)",
      path: "SAR116",
    },
    { title: "Team Debriefing Supplement (SAR 119)", path: "SAR119" },
  ],
  Clues: [
    { title: "Urban Interview Log (SAR 132)", path: "SAR132" },
    { title: "Clue Log (SAR 134)", path: "SAR134" },
    { title: "Clue Report (SAR 135)", path: "SAR135" },
  ],
  ICS: [
    { title: "Assignment List (ICS 204)", path: "ICS204" },
    { title: "Incident Radio Communications Plan (ICS 205)", path: "ICS205" },
    { title: "Medical Plan (ICS 206)", path: "ICS206" },
    { title: "Agency Check In List (ICS 211A)", path: "ICS211A" },
    { title: "Check In List (ICS 211B)", path: "ICS211B" },
    { title: "Unit Log (ICS 214)", path: "ICS214" },
  ],
  Radio: [
    { title: "Radio Log (SAR 133)", path: "SAR133" },
    { title: "Incident Radio Communications Plan (ICS 205)", path: "ICS205" },
  ],
  "Missing Person Questionnaire": [
    { title: "Missing Person Questionnaire", path: "MissingPerson" },
  ],
};

const FormHeader: React.FC<{ searchQuery: string }> = ({ searchQuery }) => {
  // Tracks the open/close state of each dropdown menu
  const [openGroups, setOpenGroups] = useState<{ [key: string]: boolean }>({});
  // Tracks the animation state of the caret icons
  const [rotationAnims] = useState<{ [key: string]: Animated.Value }>({});

  // Toggles visibility of a group
  const toggleDropdown = (group: string) => {
    if (!rotationAnims[group]) {
      rotationAnims[group] = new Animated.Value(0);
    }

    setOpenGroups((prevState) => {
      const isOpen = !prevState[group];

      let toValue = 0;
      if (isOpen) {
        toValue = 1;
      } else {
        toValue = 0;
      }

      Animated.timing(rotationAnims[group], {
        toValue: toValue,
        duration: 300,
        useNativeDriver: true,
      }).start();

      // Creates a new state object
      return {
        // Creates a shallow copy of the prevState
        ...prevState,
        // Sets the group/dropdown menu to open state
        [group]: isOpen,
      };
    });
  };

  // Filter dropdown groups depending on search
  const filteredGroups = Object.keys(dropdownGroups).reduce(
    (acc, group) => {
      // Filter items inside dropdown groups depending on search
      const filteredItems = dropdownGroups[group].filter((item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()),
      );

      // If the array filteredItems is not empty, then add the group and its items
      // to acc
      if (filteredItems.length > 0) {
        acc[group] = filteredItems;
      }

      return acc;
    },
    {} as { [key: string]: DropdownItem[] },
  );

  return (
    <ScrollView style={styles.outerContainer}>
      <View style={styles.navbar}>
        {/* Only render filtered dropdown groups */}
        {Object.keys(filteredGroups).map((group, index) => (
          <View key={index} style={styles.dropdownContainer}>
            {/* Render a TouchableOpacity for each dropdown menu to provide visual
              feedback and to toggle the dropdown menu */}
            <TouchableOpacity
              onPress={() => toggleDropdown(group)}
              style={styles.dropdownTitleContainer}
            >
              {/* Rotate the caret symbol if a dropdown menu was toggled */}
              <Animated.View
                style={{
                  transform: [
                    {
                      rotate:
                        rotationAnims[group]?.interpolate({
                          inputRange: [0, 1],
                          outputRange: ["0deg", "90deg"],
                        }) || "0deg",
                    },
                  ],
                }}
              >
                <Ionicons name="caret-forward" size={20} color="white" />
              </Animated.View>
              <Text style={styles.dropdownTitle}>{group}</Text>
            </TouchableOpacity>
            {/* If a dropdown menu was toggled, render its dropdown items */}
            {openGroups[group] && (
              <View style={styles.dropdownItems}>
                {filteredGroups[group].map((item, idx) => (
                  <TouchableOpacity
                    key={idx}
                    onPress={() => {
                      /* Go to the form when clicking the item */
                    }}
                  >
                    <Text key={idx} style={styles.dropdownItem}>
                      {item.title}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: "#00563A",
  },
  navbar: {
    backgroundColor: "#00563A",
    padding: 10,
  },
  navbarBrand: {
    color: "white",
    fontSize: 30,
    marginBottom: 20,
  },
  dropdownContainer: {
    marginBottom: 10,
  },
  dropdownTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#004d35",
    padding: 25,
    borderRadius: 5,
  },
  dropdownTitle: {
    color: "white",
    fontSize: 16,
    marginHorizontal: 10,
  },
  dropdownItems: {
    marginTop: 10,
    paddingLeft: 10,
  },
  dropdownItem: {
    padding: 10,
    backgroundColor: "white",
    marginVertical: 2,
    borderRadius: 5,
  },
});

export default FormHeader;
