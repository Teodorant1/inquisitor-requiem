import { z } from "zod";
import { customSignUp } from "~/lib/Random-Functions";

import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "~/server/api/trpc";
import { posts } from "~/server/db/schema";

export const postRouter = createTRPCRouter({
  hello: publicProcedure
    .input(z.object({ text: z.string() }))
    .query(({ input }) => {
      return {
        greeting: `Hello ${input.text}`,
      };
    }),
  register: publicProcedure
    .input(
      z.object({
        username: z
          .string()
          .min(3, { message: "Username must be at least 3 characters long" })
          .max(30, { message: "Username cannot exceed 30 characters" })
          .regex(/^[a-zA-Z0-9_]+$/, {
            message:
              "Username can only contain letters, numbers, and underscores",
          }),
        email: z
          .string()
          .min(1, { message: "Email is required" })
          .email({ message: "Invalid email address format" }),
        password: z
          .string()
          .min(8, { message: "Password must be at least 8 characters long" })
          .max(100, { message: "Password is too long" }),
        name: z
          .string()
          .min(1, { message: "Name is required" })
          .max(50, { message: "Name is too long" }),
      }),
    )
    .mutation(async ({ input }) => {
      const response = await customSignUp(
        input.username,
        input.email,
        input.password,
        input.name,
      );

      return {
        response,
      };
    }),
  create: protectedProcedure
    .input(z.object({ name: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.insert(posts).values({
        name: input.name,
        createdById: ctx.session.user.id,
      });
    }),

  getLatest: protectedProcedure.query(async ({ ctx }) => {
    const post = await ctx.db.query.posts.findFirst({
      orderBy: (posts, { desc }) => [desc(posts.createdAt)],
    });

    return post ?? null;
  }),

  getSecretMessage: protectedProcedure.query(() => {
    return "you can now see this secret message!";
  }),
});
