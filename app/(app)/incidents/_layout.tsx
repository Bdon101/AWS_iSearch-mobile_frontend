import { Stack } from "expo-router";

export default function DynamicIncident() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen
        name="[incidentId]/(tabs)"
        options={{ headerShown: false }}
      />
    </Stack>
  );
}
