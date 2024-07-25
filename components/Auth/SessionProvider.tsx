import React from "react";
import { useStorageState } from "../../hooks/storage/useStorageState";
import { FirebaseUser } from "@/types/FirebaseUser";

const AuthContext = React.createContext<{
  login: (email: string, password: string) => Promise<string>;
  signUp: (
    name: string,
    email: string,
    password: string,
    org: string,
    role: string,
  ) => Promise<string>;
  signOut: (uid: string | undefined) => Promise<string>;
  session?: string | null;
  isSessionLoading: boolean;
  isUserLoading: boolean;
  user: FirebaseUser | null;
}>({
  login: () => Promise.resolve(""),
  signUp: () => Promise.resolve(""),
  signOut: () => Promise.resolve(""),
  session: null,
  isSessionLoading: false,
  isUserLoading: false,
  user: null,
});

// This hook can be used to access the user info.
export function useSession() {
  const value = React.useContext(AuthContext);
  if (process.env.NODE_ENV !== "production") {
    if (!value) {
      throw new Error("useSession must be wrapped in a <SessionProvider />");
    }
  }

  return value;
}

export function addAuthHeader(
  otherHeaders = {},
  session: string | null | undefined,
  refreshToken: string | null | undefined,
) {
  if (!session) {
    return otherHeaders;
  }
  return {
    ...otherHeaders,
    Authorization: `Bearer ${session}`,
    "refresh-token": refreshToken,
  };
}

export function SessionProvider(props: React.PropsWithChildren) {
  const [[isSessionLoading, session], setSession] = useStorageState("session");
  const [[isUserLoading, user], setUser] = useStorageState("user");

  return (
    <AuthContext.Provider
      value={{
        login: async (email: string, password: string) => {
          // send login credentials to the server
          const res: Response = await fetch(
            `${process.env.EXPO_PUBLIC_API_URL}/auth/login`,
            {
              method: "POST",
              headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ email, password }),
            },
          ).catch((error) => {
            console.error(error);
            return error;
          });

          // parse the response json sent from server
          const json = await res.json().catch((error) => {
            console.error(error);
            return error;
          });

          // if the user didn't enter an email or password, return an error message
          if (res.status !== 200) {
            switch (json.error) {
              case "missing-email":
                return "Please enter an email!";
              case "missing-password":
                return "Please enter a password!";
              case "user-not-found":
                return "User with that email doesn't exist!";
              case "wrong-password":
                return "Incorrect password!";
              case "network-request-failed":
                return "Network request failed!";
              case "internal-error":
                return "Internal error!";
              default:
                return `Error: ${json.error}`;
            }
          }

          // attempt to parse the user information
          const { user, idToken } = json;

          // if the user is successfully parsed, set the user and session
          if (user && idToken) {
            setUser(JSON.stringify(user));
            setSession(idToken);
            return "Success!";
          }

          // return unexpected error message if there's wacky behavior
          return "Unexpected error, please try again!";
        },
        signUp: async (
          name: string,
          email: string,
          password: string,
          org: string,
          role: string,
        ) => {
          // send user credentials to server to create an account
          const res: Response = await fetch(
            `${process.env.EXPO_PUBLIC_API_URL}/auth/signup`,
            {
              method: "POST",
              headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ name, email, password, org, role }),
            },
          ).catch((error) => {
            console.error(error);
            return error;
          });

          // parse response json sent from server
          const json = await res.json().catch((error) => {
            console.error(error);
            return error;
          });

          // if server sends an error code, return the appropriate error message
          // see mobile-backend routes/auth.ts for more information
          if (res.status !== 201) {
            switch (json.error) {
              case "missing-name":
                return "Please enter a name!";
              case "missing-email":
                return "Please enter an email!";
              case "missing-password":
                return "Please enter a password!";
              case "missing-org":
                return "Please enter an organization!";
              case "missing-role":
                return "Please enter a role!";
              case "email-exists":
                return "User with that email already exists!";
              case "invalid-email":
                return "Invalid email!";
              case "weak-password":
                return "Password is too weak!";
              default:
                return `Error: ${json.error}`;
            }
          }

          // Destructure the user information
          const { user, idToken } = json;

          // if successful set the user and session token
          if (user && idToken) {
            setUser(JSON.stringify(user));
            setSession(idToken);
            return "Success!";
          }

          // return unexpected error message if there's wacky behavior
          return "Unexpected error, please try again!";
        },
        signOut: async (uid: string | undefined) => {
          // log out the user on the server and reset the session
          const res: Response = await fetch(
            `${process.env.EXPO_PUBLIC_API_URL}/auth/logout`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ uid }),
            },
          ).catch((error) => {
            console.error(error);
            return error;
          });

          // parse response json sent from server
          const json = await res.json().catch((error) => {
            console.error(error);
            return error;
          });

          // if server sends an error code, return the appropriate error message
          // see mobile-backend routes/auth.ts for more information
          if (res.status !== 200) {
            switch (json.error) {
              case "user-not-found":
                return "No user to log out!";
              case "network-request-failed":
                return "Network request failed!";
              case "internal-error":
                return "Internal error!";
              default:
                return `Error: ${json.error}`;
            }
          }

          // reset the user and session
          setUser(null);
          setSession(null);
          return "Success!";
        },
        session,
        isSessionLoading,
        isUserLoading,
        // Parse the user as a FirebaseUser to get access to fields in other files easier
        user: JSON.parse(user as string) as FirebaseUser,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
}
