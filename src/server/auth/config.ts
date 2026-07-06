import { type DefaultSession, type NextAuthConfig } from "next-auth";
// 1. Import the Credentials provider
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs"; // 1. Import bcryptjs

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
      // ...other properties
    } & DefaultSession["user"];
  }
}

export const authConfig = {
  // 2. Switch session strategy to JWT if you plan to rely entirely on credentials,
  // or keep it database-backed if you uncomment the adapter.
  // Note: Credentials auth *requires* JWT strategy in Auth.js.
  session: { strategy: "jwt" },

  providers: [
    // 3. Add the Credentials Provider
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

        if (typeof credentials.email !== "string") {
          return null;
        }

        if (typeof credentials.password !== "string") {
          return null;
        }

        const userRecord = await db.query.user.findFirst({
          where: eq(user.email, credentials.email),
        });

        if (!userRecord) {
          return null;
        }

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
        };

        if (authenticatedUser) {
          // Any object returned will be saved in `user` property of the JWT
          return authenticatedUser;
        }

        // If you return null, an error will be displayed advising the user to check their details.
        return null;
      },
    }),
  ],

  // Uncomment this if you are using a database for OAuth providers (like Discord)
  // adapter: DrizzleAdapter(db, {
  //   usersTable: users,
  //   accountsTable: accounts,
  //   sessionsTable: sessions,
  //   verificationTokensTable: verificationTokens,
  // }),

  callbacks: {
    // 4. Update callbacks to map the user ID into the session via the JWT token
    jwt: ({ token, user }) => {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    session: ({ session, token }) => {
      if (session.user && token.id) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
