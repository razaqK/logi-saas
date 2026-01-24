import NextAuth, { DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    refreshToken?: string;
    error?: string;
    accountType?: string;
    isVerified?: boolean;
    user: {
      id: string;
      role?: string;
      phone?: string;
      about?: string;
    } & DefaultSession["user"];
  }

  interface User {
    accessToken?: string;
    refreshToken?: string;
    accountType?: string;
    isVerified?: boolean;
    tokenExpirationInstant?: number;
    phone?: string;
    about?: string;
    role?: string;
    accountInfo?: {
      id: string;
      name: string;
      status: string;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    refreshToken?: string;
    accessTokenExpiry?: number;
    accountType?: string;
    isVerified?: boolean;
    error?: string;
    user?: any;
    accountInfo?: any;
  }
}