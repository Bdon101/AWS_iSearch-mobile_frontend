// This is our landing page. Should be the sign up page

import { router } from "expo-router";
import { Text, TextInput, View } from "react-native";
import { useEffect, useState } from "react";

import { useSession } from "@/components/Auth/SessionProvider";

export default function SignIn() {
  const { login, signUp, session } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [org, setOrg] = useState("");
  const [role, setRole] = useState("");
  const [isSigningUp, setIsSigningUp] = useState(false);

  // If/when the user is signed in, redirect to the home page.
  useEffect(() => {
    if (session) {
      router.push("/");
    }
  }, [session]);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Email</Text>
      <TextInput
        style={{ height: 40, borderColor: "gray", borderWidth: 1 }}
        onChangeText={setEmail}
        value={email}
      />

      <Text>Password</Text>
      <TextInput
        style={{ height: 40, borderColor: "gray", borderWidth: 1 }}
        onChangeText={setPassword}
        value={password}
      />

      {/* If you're unfamiliar with this syntax, it allows conditional rendering
      based on the value of `isSigningUp`. Here it's used to toggle the extra
      form fields and which button, login or signup, is shown.*/}
      {isSigningUp && (
        <>
          <Text>Org</Text>
          <TextInput
            style={{ height: 40, borderColor: "gray", borderWidth: 1 }}
            onChangeText={setOrg}
            value={org}
          />

          <Text>Role</Text>
          <TextInput
            style={{ height: 40, borderColor: "gray", borderWidth: 1 }}
            onChangeText={setRole}
            value={role}
          />
        </>
      )}

      {!isSigningUp && (
        <Text
          onPress={() => {
            login(email, password);
          }}
        >
          Log In
        </Text>
      )}

      {isSigningUp && (
        <Text
          onPress={() => {
            signUp(email, password, org, role);
          }}
        >
          Sign Up
        </Text>
      )}

      {!isSigningUp && (
        <Text
          onPress={() => {
            setIsSigningUp(true);
          }}
        >
          Don't have an account? Sign Up
        </Text>
      )}

      {isSigningUp && (
        <Text
          onPress={() => {
            setIsSigningUp(false);
          }}
        >
          Already have an account? Log In
        </Text>
      )}
    </View>
  );
}
