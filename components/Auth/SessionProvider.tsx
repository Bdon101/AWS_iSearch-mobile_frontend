import React from "react";
import { useStorageState } from "../../hooks/storage/useStorageState";

const AuthContext = React.createContext<{
  login: (email: string, password: string) => void;
  signUp: (email: string, password: string, org: string, role: string) => void;
  signOut: () => void;
  session?: string | null;
  isLoading: boolean;
  user: JSON | null;
}>({
  login: () => null,
  signUp: () => null,
  signOut: () => null,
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

          // if the login is successful parse the user information
          const { user, idToken } = await res.json().catch((error) => {
            console.error(error);
            return error;
          });

          // if the user is successfully parsed, set the user and session
          setUser(user);
          setSession(idToken);
        },
        signUp: async (
          email: string,
          password: string,
          org: string,
          role: string,
        ) => {
          // send user credentials to server to create an account
          await fetch(`${process.env.EXPO_PUBLIC_API_URL}/auth/signup`, {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password, org, role }),
          })
            .then((res: Response) => {
              // if the sign up is successful parse the user information
              res
                .json()
                .then(({ user, idToken }) => {
                  // if the user is successfully parsed, set the user and session
                  setUser(user);
                  setSession(idToken);
                })
                .catch((error) => {
                  console.error(error);
                  return error;
                });
            })
            .catch((error) => {
              console.error(error);
              return error;
            });
        },
        signOut: async () => {
          // log out the user on the server and reset the session
          await fetch(`${process.env.EXPO_PUBLIC_API_URL}/auth/logout`, {
            method: "POST",
          })
            .then(() => {
              setUser(null);
              setSession(null);
            })
            .catch((error) => {
              console.error(error);
              return error;
            });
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
