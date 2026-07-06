/**
 * This is an example of how to use the multi-project schema feature of Drizzle ORM. Use the same
 * database instance for multiple projects.
 *
 * @see https://orm.drizzle.team/docs/goodies#multi-project-schema
 */

import {
  pgTable,
  index,
  unique,
  check,
  uuid,
  timestamp,
  text,
  boolean,
  foreignKey,
  bigint,
  pgTableCreator,
} from "drizzle-orm/pg-core";
import { relations, sql } from "drizzle-orm";
export const createTable = pgTableCreator((name) => `${name}`);

export const user = pgTable(
  "user",
  {
    id: uuid()
      .primaryKey()
      .notNull()
      .$defaultFn(() => crypto.randomUUID()),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "string" }),
    updatedAt: timestamp("updated_at", { withTimezone: true, mode: "string" }),
    deletedAt: timestamp("deleted_at", { withTimezone: true, mode: "string" }),
    username: text().notNull(),
    password: text().notNull(),
    apiKey: text("api_key").notNull(),
    name: text().default("").notNull(),
    email: text().notNull(),
    emailVerified: boolean("email_verified").default(false).notNull(),
    image: text(),
    isActivated: boolean("is_activated").default(false).notNull(),
  },
  (table) => [
    index("idx_user_api_key").using(
      "btree",
      table.apiKey.asc().nullsLast().op("text_ops"),
    ),
    index("idx_user_deleted_at").using(
      "btree",
      table.deletedAt.asc().nullsLast().op("timestamptz_ops"),
    ),
    unique("uni_user_email").on(table.email),
    unique("uni_user_username").on(table.username),
    unique("uni_user_api_key").on(table.apiKey),
    check("user_username_not_null", sql`NOT NULL username`),
    check("user_password_not_null", sql`NOT NULL password`),
    check("user_api_key_not_null", sql`NOT NULL api_key`),
    check("user_name_not_null", sql`NOT NULL name`),
    check("user_email_not_null", sql`NOT NULL email`),
    check("user_email_verified_not_null", sql`NOT NULL email_verified`),
    check("user_is_activated_not_null", sql`NOT NULL is_activated`),
    check("user_id_not_null", sql`NOT NULL id`),
  ],
);

export const exam = pgTable(
  "exam",
  {
    id: uuid()
      .primaryKey()
      .notNull()
      .$defaultFn(() => crypto.randomUUID()),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "string" }),
    updatedAt: timestamp("updated_at", { withTimezone: true, mode: "string" }),
    deletedAt: timestamp("deleted_at", { withTimezone: true, mode: "string" }),
    userId: uuid("user_id"),
    status: text().default("pending"),
    originalFile: text("original_file"),
  },
  (table) => [
    index("idx_exam_deleted_at").using(
      "btree",
      table.deletedAt.asc().nullsLast().op("timestamptz_ops"),
    ),
    check("exam_id_not_null", sql`NOT NULL id`),
  ],
);

export const analyzeResult = pgTable(
  "analyze_result",
  {
    id: uuid()
      .primaryKey()
      .notNull()
      .$defaultFn(() => crypto.randomUUID()),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "string" }),
    updatedAt: timestamp("updated_at", { withTimezone: true, mode: "string" }),
    deletedAt: timestamp("deleted_at", { withTimezone: true, mode: "string" }),
    examId: uuid("exam_id"),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    sampleId: bigint("sample_id", { mode: "number" }),
    modelUsed: text("model_used").notNull(),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    promptTokens: bigint("prompt_tokens", { mode: "number" }),
    // You can use { mode: "bigint" } if numbers are exceeding js number limitations
    completionTokens: bigint("completion_tokens", { mode: "number" }),
    response: text(),
  },
  (table) => [
    index("idx_analyze_result_deleted_at").using(
      "btree",
      table.deletedAt.asc().nullsLast().op("timestamptz_ops"),
    ),
    foreignKey({
      columns: [table.examId],
      foreignColumns: [exam.id],
      name: "fk_exam_results",
    }),
    check("analyze_result_model_used_not_null", sql`NOT NULL model_used`),
    check("analyze_result_id_not_null", sql`NOT NULL id`),
  ],
);

export const analyzeResultRelations = relations(analyzeResult, ({ one }) => ({
  exam: one(exam, {
    fields: [analyzeResult.examId],
    references: [exam.id],
  }),
}));

export const examRelations = relations(exam, ({ many }) => ({
  analyzeResults: many(analyzeResult),
}));
