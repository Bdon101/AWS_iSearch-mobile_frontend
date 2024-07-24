// currently not being used, full content copied into @app/(app)/incidents/[incideentId]/(tabs)/(formViews)/AllForms.tsx

import { useNavigation } from "expo-router";
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

// all sub-sections of forms with one return button
// TODO: make each file a clickable element that directs to the specified form
// TODO: fix the return button
export function AllFormsNav() {
  const navigation = useNavigation();

  return (
    <ScrollView>
      <Text style={styles.FormNavMainHeader}>All Forms</Text>
      <CheckinBriefingNav returnbutton={false} />
      <AssignmentNav returnbutton={false} />
      <DebriefingNav returnbutton={false} />
      <CluesNav returnbutton={false} />
      <ICSNav returnbutton={false} />
      <RadioNav returnbutton={false} />
      <MissingPersonQuestionnaireNav returnbutton={false} />
      <ReturnToIncidentButton />
    </ScrollView>
  );
}

// each subsection with [currently broken] return button

export function CheckinBriefingNav({ returnbutton = true }) {
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={styles.ContainerSpacing}>
      <Text style={styles.FormNavTitle}>Check-in and Briefing</Text>
      <Text style={styles.FormNameText}>
        General Briefing - Generic Incident (SAR 100)
      </Text>
      <Text style={styles.FormNameText}>
        General Briefing - Missing Person (SAR 100A)
      </Text>
      <Text style={styles.FormNameText}>
        Individual Availability Assignment (SAR 131)
      </Text>
      <Text style={styles.FormNameText}>Agency Check In List (ICS 211A)</Text>
      <Text style={styles.FormNameText}>Check In List (ICS 211B)</Text>
      {returnbutton ? <ReturnToIncidentButton /> : ""}
    </ScrollView>
  );
}

export function AssignmentNav({ returnbutton = true }) {
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={styles.ContainerSpacing}>
      <Text style={styles.FormNavTitle}>Assignment</Text>
      <Text style={styles.FormNameText}>Team Assignment (SAR 104)</Text>
      <Text style={styles.FormNameText}>Assignment List (ICS 204)</Text>
      {returnbutton ? <ReturnToIncidentButton /> : ""}
    </ScrollView>
  );
}

export function DebriefingNav({ returnbutton = true }) {
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={styles.ContainerSpacing}>
      <Text style={styles.FormNavTitle}>Debriefing</Text>
      <Text style={styles.FormNameText}>Team Debriefing (SAR 110)</Text>
      <Text style={styles.FormNameText}>
        Team Debriefing - Dog Supplement (SAR 111)
      </Text>
      <Text style={styles.FormNameText}>
        Team Debriefing - Area Search Supplement (SAR 112)
      </Text>
      <Text style={styles.FormNameText}>
        Team Debriefing - Tracking Team Supplement (SAR 115)
      </Text>
      <Text style={styles.FormNameText}>
        Team Debriefing - Hasty Search Supplement (SAR 116)
      </Text>
      <Text style={styles.FormNameText}>
        Team Debriefing Supplement (SAR 119)
      </Text>
      {returnbutton ? <ReturnToIncidentButton /> : ""}
    </ScrollView>
  );
}

export function CluesNav({ returnbutton = true }) {
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={styles.ContainerSpacing}>
      <Text style={styles.FormNavTitle}>Clues</Text>
      <Text style={styles.FormNameText}>Urban Interview Log (SAR 132)</Text>
      <Text style={styles.FormNameText}>Clue Log (SAR 134)</Text>
      <Text style={styles.FormNameText}>Clue Report (SAR 135)</Text>
      {returnbutton ? <ReturnToIncidentButton /> : ""}
    </ScrollView>
  );
}

export function ICSNav({ returnbutton = true }) {
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={styles.ContainerSpacing}>
      <Text style={styles.FormNavTitle}>ICS</Text>
      <Text style={styles.FormNameText}>Assignment List (ICS 204)</Text>
      <Text style={styles.FormNameText}>
        Incident Radio Communications Plan (ICS 205)
      </Text>
      <Text style={styles.FormNameText}>Medical Plan (ICS 206)</Text>
      <Text style={styles.FormNameText}>Agency Check In List (ICS 211A)</Text>
      <Text style={styles.FormNameText}>Check In List (ICS 211B)</Text>
      <Text style={styles.FormNameText}>Unit Log (ICS 214)</Text>
      {returnbutton ? <ReturnToIncidentButton /> : ""}
    </ScrollView>
  );
}

export function RadioNav({ returnbutton = true }) {
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={styles.ContainerSpacing}>
      <Text style={styles.FormNavTitle}>Radio</Text>
      <Text style={styles.FormNameText}>Radio Log (SAR 133)</Text>
      <Text style={styles.FormNameText}>
        Incident Radio Communications Plan (ICS 205)
      </Text>
      {returnbutton ? <ReturnToIncidentButton /> : ""}
    </ScrollView>
  );
}

export function MissingPersonQuestionnaireNav({ returnbutton = true }) {
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={styles.ContainerSpacing}>
      <Text style={styles.FormNavTitle}>Missing Person Questionnaire</Text>
      <Text style={styles.FormNameText}>Missing Person Questionnaire</Text>
      {returnbutton ? <ReturnToIncidentButton /> : ""}
    </ScrollView>
  );
}

// the return button
// when clicked should direct to the incident dashboard
const ReturnToIncidentButton = () => {
  const navigation = useNavigation();

  return (
    <View
      style={{ flexDirection: "row", justifyContent: "flex-end", padding: 20 }}
    >
      <TouchableOpacity
        style={{ borderRadius: 20, backgroundColor: "grey" }}
        onPress={() => navigation.navigate("TestDashboard" as never)}
      >
        <Text style={styles.ReturnButtonText}>Return to Incident</Text>
      </TouchableOpacity>
    </View>
  );
};

export const styles = StyleSheet.create({
  ContainerSpacing: {
    flexGrow: 1,
    paddingVertical: 10,
  },
  FormNavMainHeader: {
    paddingTop: 20,
    paddingHorizontal: 20,
    fontWeight: "bold",
    fontSize: 30,
  },
  FormNavTitle: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    fontWeight: "bold",
    fontSize: 20,
  },
  FormNameText: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    textDecorationLine: "underline",
    color: "#00568A",
  },
  ReturnButtonText: {
    padding: 10,
    textAlign: "center",
    fontWeight: "bold",
    color: "white",
  },
});
