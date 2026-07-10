/* eslint-disable @typescript-eslint/prefer-optional-chain */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { z } from "zod";
import { customSignUp } from "~/lib/Random-Functions";
import axios from "axios";
import FormData from "form-data";
import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "~/server/api/trpc";
import { exam, user } from "~/server/db/schema";
import { eq } from "drizzle-orm";
import { TRPCError } from "@trpc/server";

export const postRouter = createTRPCRouter({
  getAllExams: protectedProcedure.query(async ({ ctx, input }) => {
    const allexams = await ctx.db.query.exam.findMany({
      with: {
        analyzeResults: true,
      },
    });

    console.log("All exams retrieved:", allexams);
    console.log("Current user ID:", ctx.session.user.id);

    const examlist = await ctx.db.query.exam.findMany({
      where: eq(exam.userId, ctx.session.user.id),
      with: {
        analyzeResults: true,
      },
    });

    console.log("Exam list retrieved:", examlist);

    return {
      examlist,
    };
  }),

  processPdf: protectedProcedure
    .input(
      z.object({
        // file: z.instanceof(File),
        file: z.string(), // 👈 Change from z.instanceof(File) to z.string()
        pdfconfig: z.string(), // Pass your stringified config struct here
        usedefault: z.boolean().default(false), // somewhatOptional flag to use default config
      }),
    )
    .mutation(async ({ ctx, input }) => {
      try {
        const found_user = await ctx.db.query.user.findFirst({
          where: eq(user.email, ctx.session.user.email),
        });

        if (!found_user) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "User not found",
          });
        }

        if (!found_user.isActivated) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message:
              "User is not activated. Please activate your account to proceed.",
          });
        }

        const apiKey = found_user.apiKey;

        const golangUrl =
          process.env.NEXT_PRIVATE_GOLANG_URL ?? "http://localhost:8080";

        const fileBuffer = Buffer.from(input.file, "base64");

        // 1. Rebuild multipart form data for the Go engine using `form-data`
        const form = new FormData();
        form.append("file", fileBuffer, {
          filename: "uploaded_exam.pdf",
          contentType: "application/pdf",
        });
        form.append("usedefault", input.usedefault.toString());
        form.append("pdfconfig", input.pdfconfig);

        // 2. Forward request to Go via Axios
        const headers = {
          ...form.getHeaders(),
          "X-Inquisitor-Key": apiKey,
          "X-User-ID": found_user.id,
        };

        try {
          const response = await axios.post(
            `${golangUrl}/api/exams/upload-mutate-download`,
            form,
            {
              headers,
              responseType: "arraybuffer",
            },
          );

          // 3. Convert binary array buffer back to base64 string to send across tRPC wire safely
          const base64File = Buffer.from(response.data).toString("base64");

          return {
            success: true,
            fileData: base64File,
          };
        } catch (err: any) {
          // Enhanced error logging for upstream failures (redact API key)
          const status = err.response?.status;
          const respHeaders = { ...err.response?.headers };
          if (respHeaders && respHeaders["x-inquisitor-key"]) {
            respHeaders["x-inquisitor-key"] = "<redacted>";
          }
          const body = err.response?.data
            ? Buffer.from(err.response.data).toString("utf8")
            : undefined;
          console.error("Go backend error:", { status, respHeaders, body });
          throw err;
        }
      } catch (error) {
        console.error("Error pushing pipeline to Go backend:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Go Matrix Engine pipeline processing failed.",
        });
      }
    }),

  // Mutation 2: Deep Structure Document Analysis Loop
  analyzePdf: protectedProcedure
    .input(
      z.object({
        file: z.string(), // 👈 Fix 1: Accept the clean Base64 string payload
        iterations: z.number().min(1).max(500),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      try {
        const found_user = await ctx.db.query.user.findFirst({
          where: eq(user.email, ctx.session.user.email),
        });

        if (!found_user) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "User not found",
          });
        }

        if (!found_user.isActivated) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message:
              "User is not activated. Please activate your account to proceed.",
          });
        }

        const apiKey = found_user.apiKey;
        const golangUrl =
          process.env.NEXT_PRIVATE_GOLANG_URL ?? "http://localhost:8080";

        // Fix 2: Reconstruct the base64 string to a safe Node.js binary Buffer
        const fileBuffer = Buffer.from(input.file, "base64");

        // Fix 3: Use proper Node form metadata layout structures
        const form = new FormData();
        form.append("file", fileBuffer, {
          filename: "uploaded_exam.pdf",
          contentType: "application/pdf",
        });
        form.append("iterations", String(input.iterations));

        const response = await axios.post(
          `${golangUrl}/api/exams/analyze`,
          form,
          {
            headers: {
              ...form.getHeaders(), // 👈 Explicitly forward the proper multipart boundaries
              "X-Inquisitor-Key": apiKey,
              "X-User-ID": found_user.id, // 👈 Supplies the custom header tag required by Go
            },
          },
        );

        return {
          success: true,
          analysisResult: response.data as string, // This maps directly to your refactored Go JSON payload
        };
      } catch (error) {
        console.error("Error pushing loop analysis to Go backend:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Go Matrix Engine analysis loop failed.",
        });
      }
    }),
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
      }),
    )
    .mutation(async ({ input }) => {
      const response = await customSignUp(
        input.username,
        input.email,
        input.password,
        input.username,
      );

      return {
        response,
      };
    }),

  getSecretMessage: protectedProcedure.query(() => {
    return "you can now see this secret message!";
  }),
});
