// This is our landing page. Should be the sign up page

import { router } from "expo-router";
import {
  Text,
  TextInput,
  View,
  StyleSheet,
  Pressable,
  ScrollView,
} from "react-native";
import { useState } from "react";

import { useSession } from "@/components/Auth/SessionProvider";
import Icon from "react-native-vector-icons/Ionicons";
import { useToast } from "react-native-toast-notifications";

export default function SignIn() {
  const { login, signUp } = useSession();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [org, setOrg] = useState("");
  const [role, setRole] = useState("");
  const [isSigningUp, setIsSigningUp] = useState(false);
  const toast = useToast();

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (type: "login" | "signup") => {
    let res: string = "Failed!";

    // validate common form inputs
    if (!email || !password) {
      toast.show("Please fill in email and password!", {
        type: "danger",
      });

      return;
    }

    if (type === "login") {
      // if inputs are valid, send request to server
      res = await login(email, password);
    } else if (type === "signup") {
      // validate signUp specific form inputs
      if (!name || !org || !role) {
        toast.show("Please fill in all fields!", {
          type: "danger",
        });
        return;
      }

      // validate password length
      if (password.length < 6) {
        toast.show("Password must be at least 6 characters!", {
          type: "danger",
        });
        return;
      }

      // if inputs are valid, send request to server
      res = await signUp(name, email, password, org, role);
    }

    if (res === "Success!") {
      toast.show(res, {
        type: "success",
      });

      // Redirect to the home page
      router.replace("/");
    } else {
      toast.show(res, {
        type: "danger",
      });
    }
  };

  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* If you're unfamiliar with this syntax, it allows conditional rendering
        based on the value of `isSigningUp`. Here it's used to toggle the extra
        form fields and which button, login or signup, is shown.*/}

        {isSigningUp && (
          <>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              onChangeText={setName}
              value={name}
            />
          </>
        )}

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
          <Pressable style={styles.iconContainer} onPress={toggleShowPassword}>
            <Icon
              name={showPassword ? "eye" : "eye-off"}
              style={{ color: "white" }}
              size={20}
            />
          </Pressable>
        </View>

        {isSigningUp && (
          <>
            <Text
              style={{
                marginTop: 8,
                color: "red",
                opacity: password.length < 6 ? 100 : 0,
              }}
            >
              * Password must be at least 6 characters
            </Text>

            <>
              <Text style={styles.label}>Org</Text>
              <TextInput
                style={styles.input}
                onChangeText={setOrg}
                value={org}
              />

              <Text style={styles.label}>Role</Text>
              <TextInput
                style={styles.input}
                onChangeText={setRole}
                value={role}
              />
            </>
          </>
        )}

        {!isSigningUp && (
          <Text
            style={styles.button}
            onPress={() => {
              handleSubmit("login");
            }}
          >
            Log In
          </Text>
        )}

        {isSigningUp && (
          <Text
            style={styles.button}
            onPress={() => {
              handleSubmit("signup");
            }}
          >
            Sign Up
          </Text>
        )}

        {!isSigningUp && (
          <Text
            style={styles.label}
            onPress={() => {
              setIsSigningUp(true);
            }}
          >
            Don't have an account? <Text style={styles.button}>Sign Up</Text>
          </Text>
        )}

        {isSigningUp && (
          <Text
            style={styles.label}
            onPress={() => {
              setIsSigningUp(false);
            }}
          >
            Already have an account? <Text style={styles.button}>Log In</Text>
          </Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#003428",
  },
  scroll: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    height: "5%",
    minHeight: 50,
    width: "70%",
    paddingHorizontal: 10,
    color: "white",
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 100,
  },
  passwordContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    height: "5%",
    minHeight: 50,
    width: "80%",
    marginLeft: "10%",
  },
  passwordInput: {
    flex: 1,
    height: "100%",
    width: "90%",
    paddingHorizontal: 10,
    color: "white",
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 100,
  },
  iconContainer: {
    width: "10%",
    justifyContent: "center",
    alignItems: "center",
    minWidth: 30,
    minHeight: 30,
    padding: 5,
    margin: 5,
  },
  label: {
    color: "white",
    padding: 5,
    margin: 5,
  },
  button: {
    color: "#D2B48C",
    padding: 5,
    margin: 5,
  },
});
