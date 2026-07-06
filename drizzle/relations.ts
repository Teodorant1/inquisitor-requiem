import { relations } from "drizzle-orm/relations";
import { exam, analyzeResult } from "./schema";

export const analyzeResultRelations = relations(analyzeResult, ({one}) => ({
	exam: one(exam, {
		fields: [analyzeResult.examId],
		references: [exam.id]
	}),
}));

export const examRelations = relations(exam, ({many}) => ({
	analyzeResults: many(analyzeResult),
}));