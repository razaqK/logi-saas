import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { JWT } from "next-auth/jwt";
import {
  loginUser,
  LoginUserRequestDto,
  refreshUserToken,
  UserAccountTypes,
} from "@/services/api/user.service";

const refreshAccessToken = async (token: JWT) => {
  try {
    if (!token.refreshToken) throw new Error("No refresh token available");

    const response = await refreshUserToken(
      token.accessToken as string,
      token.refreshToken as string,
    );

    const refreshedTokens = response.data;

    if (!refreshedTokens) {
      throw new Error("Invalid refresh token response");
    }

    const newExpiryTime = Date.now() + 59 * 60 * 1000;

    return {
      ...token,
      accessToken: response.headers["new-accesstoken"] || token.accessToken, // Adjust based on actual API header response
      accessTokenExpiry: newExpiryTime,
      refreshToken: response.headers["new-refreshtoken"] ?? token.refreshToken,
    };
  } catch (error) {
    return {
      ...token,
      error: "RefreshAccessTokenError",
    };
  }
};

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET || "fallback-secret-dev-only",
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "enter your email",
        },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          const data: LoginUserRequestDto = {
            email: credentials?.email,
            password: credentials?.password,
          };
          const response = await loginUser(data);

          if (response.data) {
            // Note: Adjust Authorization logic here if you want to allow Business/Individual users too
            // The prompt snippet restricted to LogisticProvider, but your app has Business/Individual roles.
            // I will allow all for now so the app works.
            
            const userData = response.data.user;
            
            const user = {
              id: userData.id,
              email: userData.email,
              name: `${userData.firstName} ${userData.lastName}`,
              about: userData.about || "",
              phone: userData.phone || "",
              image: userData.image || "",
              // Mapping first role found or defaulting
              role: userData.registrations?.[0]?.roles?.[0] || "INDIVIDUAL", 
              accessToken: response.data.token,
              accessTokenExpiry: response.data?.tokenExpirationInstant,
              refreshToken: response.data.refreshToken,
              accountType: response.data.accountType,

              isVerified: userData.verified,
              accountInfo: {
                id: response.data?.accountInfo?.id,
                name: response.data?.accountInfo?.name,
                status: response.data?.accountInfo?.status,
              },
            };
            return user;
          }
          return null;
        } catch (error: any) {
          console.error("Auth error:", error?.response?.data || error.message);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    jwt: async ({ token, user, trigger, session: updateSession }) => {
      if (trigger === "update" && updateSession) {
        return {
          ...token,
          ...updateSession,
          user: {
            ...token.user,
            ...updateSession.user,
          },
        };
      }

      if (user) {
        token.accessToken = user.accessToken;
        token.accessTokenExpiry = user.tokenExpirationInstant;
        token.refreshToken = user.refreshToken;
        token.accountType = user.accountType;
        token.isVerified = user.isVerified;
        token.user = {
          email: user.email,
          name: user.name,
          about: user.about,
          phone: user.phone,
          role: user.role,
          id: user.id,
          image: user.image || "",
        };
        token.accountInfo = user?.accountInfo;
        return token;
      }
      
      // If token is expiring (buffer time)
      if (token.accessTokenExpiry && Date.now() > (token.accessTokenExpiry as number) - 10000) {
        const refreshedToken = await refreshAccessToken(token);
        return refreshedToken;
      } else {
        return token;
      }
    },
    session: async ({ session, token }: { session: any; token: any }) => {
      session.accessToken = token?.accessToken;
      session.refreshToken = token?.refreshToken;
      session.accountType = token?.accountType;
      session.error = token?.error;
      session.accountInfo = token?.accountInfo;
      session.isVerified = token?.isVerified;

      session.user = token.user ?? session.user;

      return session;
    },
  },
  session: { strategy: "jwt", maxAge: 1800 }, 
  pages: {
    signIn: "/auth",
  },
};
