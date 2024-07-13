// This is our landing page. Should be the sign up page

import { router } from "expo-router";
import {
  Text,
  TextInput,
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useEffect, useState } from "react";

import { useSession } from "@/components/Auth/SessionProvider";
import Icon from "react-native-vector-icons/Ionicons";

export default function SignIn() {
  const { login, signUp, session } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [org, setOrg] = useState("");
  const [role, setRole] = useState("");
  const [isSigningUp, setIsSigningUp] = useState(false);

  // If/when the user is signed in, redirect to the home page.
  useEffect(() => {
    if (session) {
      router.push("/");
    }
  }, [session]);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <View style={styles.page}>
      <Text style={styles.label}>Email</Text>
      <TextInput style={styles.input} onChangeText={setEmail} value={email} />

      <Text style={styles.label}>Password</Text>
      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          onChangeText={setPassword}
          value={password}
          secureTextEntry={!showPassword}
        />
        <TouchableOpacity onPress={toggleShowPassword}>
          <Icon
            name={showPassword ? "eye-off" : "eye"}
            style={styles.icon}
            size={20}
          />
        </TouchableOpacity>
      </View>

      {/* If you're unfamiliar with this syntax, it allows conditional rendering
      based on the value of `isSigningUp`. Here it's used to toggle the extra
      form fields and which button, login or signup, is shown.*/}
      {isSigningUp && (
        <>
          <Text style={styles.label}>Org</Text>
          <TextInput style={styles.input} onChangeText={setOrg} value={org} />

          <Text style={styles.label}>Role</Text>
          <TextInput style={styles.input} onChangeText={setRole} value={role} />
        </>
      )}

      {!isSigningUp && (
        <Text
          style={styles.button}
          onPress={() => {
            login(email, password);
          }}
        >
          Log In
        </Text>
      )}

      {isSigningUp && (
        <Text
          style={styles.button}
          onPress={() => {
            signUp(email, password, org, role);
          }}
        >
          Sign Up
        </Text>
      )}

      {!isSigningUp && (
        <Text
          style={styles.button}
          onPress={() => {
            setIsSigningUp(true);
          }}
        >
          Don't have an account? Sign Up
        </Text>
      )}

      {isSigningUp && (
        <Text
          style={styles.button}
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

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#003021",
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    height: "5%",
    width: "70%",
    paddingHorizontal: 10,
    color: "white",
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 100,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: "5%",
    width: "80%",
    marginLeft: "10%",
  },
  passwordInput: {
    flex: 1,
    height: "100%",
    paddingHorizontal: 10,
    color: "white",
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 100,
  },
  icon: {
    color: "white",
    padding: 5,
    margin: 5,
  },
  label: {
    color: "white",
    padding: 5,
    margin: 5,
  },
  button: {
    color: "white",
    padding: 5,
    margin: 5,
  },
});
