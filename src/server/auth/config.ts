import { type DefaultSession, type NextAuthConfig } from "next-auth";
import DiscordProvider from "next-auth/providers/discord";
// 1. Import the Credentials provider
import CredentialsProvider from "next-auth/providers/credentials";

import { db } from "~/server/db";
import {
  accounts,
  sessions,
  users,
  verificationTokens,
} from "~/server/db/schema";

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
    DiscordProvider,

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

        // TODO: Replace this with your actual database lookup and password verification
        // e.g., using bcrypt, argon2, etc.
        // const user = await db.query.users.findFirst({
        //   where: (users, { eq }) => eq(users.email, credentials.email)
        // });

        // Dummy verification example:
        const user = {
          id: "1",
          name: "Test User",
          email: credentials.email as string,
        };

        if (user) {
          // Any object returned will be saved in `user` property of the JWT
          return user;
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
