// user type for FirebaseUser used in user attribute of useSession
export type FirebaseUser =
  | {
      apiKey: string;
      appName: string;
      createdAt: string;
      email: string;
      emailVerified: boolean;
      isAnonymous: boolean;
      lastLoginAt: string;

      providerData: {
        displayName: string;
        email: string;
        phoneNumber: string;
        photoURL: string;
        providerId: string;
        uid: string;
      }[];

      stsTokenManager: {
        accessToken: string;
        expirationTime: number;
        refreshToken: string;
      };

      uid: string;
    }
  | undefined;
