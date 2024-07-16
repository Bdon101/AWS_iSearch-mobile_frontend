import React from "react";
import { useStorageState } from "../../hooks/storage/useStorageState";

const AuthContext = React.createContext<{
  login: (email: string, password: string) => Promise<boolean>;
  signUp: (
    email: string,
    password: string,
    org: string,
    role: string,
  ) => Promise<boolean>;
  signOut: () => Promise<boolean>;
  session?: string | null;
  isLoading: boolean;
  user: JSON | null;
}>({
  login: () => Promise.resolve(false),
  signUp: () => Promise.resolve(false),
  signOut: () => Promise.resolve(false),
  session: null,
  isLoading: false,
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

export function SessionProvider(props: React.PropsWithChildren) {
  const [[isLoading, session], setSession] = useStorageState("session");
  const [user, setUser] = React.useState(null);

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

          // attempt to parse the user information
          const { user, idToken } = await res.json().catch((error) => {
            console.error(error);
            return error;
          });

          // if the user is successfully parsed, set the user and session
          if (user && idToken) {
            setUser(user);
            setSession(idToken);
            return true;
          }
          setUser(user);
          setSession(idToken);

          // return false on failure
          return false;
        },
        signUp: async (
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
              body: JSON.stringify({ email, password, org, role }),
            },
          ).catch((error) => {
            console.error(error);
            return error;
          });

          // attempt to parse the user information
          const { user, idToken } = await res.json().catch((error) => {
            console.error(error);
            return error;
          });

          // if successful set the user and session token
          if (user && idToken) {
            setUser(user);
            setSession(idToken);
            return true;
          }

          // return false on failure
          return false;
        },
        signOut: async () => {
          // log out the user on the server and reset the session
          const res: Response = await fetch(
            `${process.env.EXPO_PUBLIC_API_URL}/auth/logout`,
            {
              method: "POST",
            },
          ).catch((error) => {
            console.error(error);
            return error;
          });

          // if the status is successful, reset the user and session
          if (res.status >= 200 && res.status < 300) {
            // reset the user and session
            setUser(null);
            setSession(null);
            return true;
          }

          // return false on failure
          return false;
        },
        session,
        isLoading,
        user,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
}
