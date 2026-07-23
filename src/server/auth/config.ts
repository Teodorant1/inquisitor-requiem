import { type DefaultSession, type NextAuthConfig } from "next-auth";
// 1. Explicitly import the submodule so TypeScript registers its existence
import "next-auth/jwt";

// 2. All your essential logic imports fully restored
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { db } from "~/server/db";
import { user } from "~/server/db/schema";
import { eq } from "drizzle-orm";

/**
 * Module augmentation for `next-auth` types.
 */
declare module "next-auth" {
  interface Session extends DefaultSession {
    user: {
      id: string;
      username: string; // 👈 Username added to frontend Session
      email: string; // 👈 Email added to frontend Session
    } & DefaultSession["user"];
  }

  interface User {
    id?: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
    username?: string; // 👈 Type user payload from database
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string; // 👈 Explicit strict string type
    username?: string;
    email?: string;
  }
}

export const authConfig = {
  trustHost: true,
  // Switch session strategy to JWT for credentials auth
  session: { strategy: "jwt" },

  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "hello@example.com",
        },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // Safe guard check
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        if (
          typeof credentials.email !== "string" ||
          typeof credentials.password !== "string"
        ) {
          return null;
        }

        // Uses your db and user imports
        const userRecord = await db.query.user.findFirst({
          where: eq(user.email, credentials.email),
        });

        if (!userRecord) {
          return null;
        }

        // Uses your bcrypt import
        const passwordValid = userRecord.password.startsWith("$2")
          ? await bcrypt.compare(credentials.password, userRecord.password)
          : credentials.password === userRecord.password;

        if (!passwordValid) {
          return null;
        }

        const authenticatedUser = {
          id: userRecord.id,
          name: userRecord.name,
          email: userRecord.email,
          image: userRecord.image ?? undefined,
          username: userRecord.username, // Passes username from schema
        };

        if (authenticatedUser) {
          return authenticatedUser;
        }

        return null;
      },
    }),
  ],

  callbacks: {
    jwt: ({ token, user }) => {
      if (user) {
        // Fallback to empty string if user.id is somehow undefined, resolving strict types
        token.id = user.id ?? "";
        token.username = user.username;
        token.email = user.email ?? undefined;
      }
      return token;
    },
    session: ({ session, token }) => {
      if (session.user) {
        // token.id is now strictly a string, satisfying session typing perfectly
        session.user.id = token.id;
        session.user.username = token.username ?? "";
        session.user.email = token.email ?? "";
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
