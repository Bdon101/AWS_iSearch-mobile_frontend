import { Stack } from "expo-router";
import { View, Text } from "react-native";

export default function DynamicIncident() {
    // return 
    // <View>
    //     <Text> Hello</Text>
    // </View>
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
