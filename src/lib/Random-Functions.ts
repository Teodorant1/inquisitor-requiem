import { db } from "~/server/db";
import { user } from "~/server/db/schema";
import { eq } from "drizzle-orm";
// 1. Import bcryptjs for secure hashing
import bcrypt from "bcryptjs";

export async function customSignUp(
  username: string,
  email: string,
  password: string,
  name: string,
) {
  // Check if the user already exists
  const existingUser = await db.query.user.findFirst({
    where: eq(user.username, username),
  });

  if (existingUser) {
    throw new Error("Username already taken.");
  }

  // 2. Hash your incoming password using a standard salt round of 10
  const SALT_ROUNDS = 10;
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  const generatedApiKey = crypto.randomUUID();

  // 3. Perform manual Drizzle insertion
  // 3. Perform manual Drizzle insertion matching your exact schema definitions
  const [newUser] = await db
    .insert(user)
    .values({
      id: crypto.randomUUID(), // Explicitly mapped to "id" via schema
      name: name.trim(), // Defaults to "" via schema if not provided
      username: username.trim(),
      email: email.trim(),
      password: hashedPassword,
      emailVerified: false, // Explicitly mapped to "email_verified" via schema
      isActivated: false, // Explicitly mapped to "is_activated" via schema
      apiKey: generatedApiKey, // Explicitly
      // Explicit dates provided to guarantee alignment,
      // although .defaultNow() would handle these on omission
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),

      // Explicitly nullable/unassigned items left to handle implicitly:
      // image: null,
      // deletedAt: null,
    })
    .returning();

  if (!newUser) {
    throw new Error("Failed to create user.");
  }

  return {
    success: true,
    user: {
      id: newUser.id,
      username: newUser.username,
    },
  };
}
