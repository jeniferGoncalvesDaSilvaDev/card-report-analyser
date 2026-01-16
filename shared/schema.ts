
import { pgTable, text, serial, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const reports = pgTable("reports", {
  id: serial("id").primaryKey(),
  fileName: text("file_name").notNull(),
  rawText: text("raw_text"),
  analysis: jsonb("analysis").$type<{
    stats: {
      total: number;
      media: number;
      mediana: number;
      desvioPadrao: number;
      minimo: number;
      maximo: number;
      quantidade: number;
      ticketMedio: number;
    };
    data: {
      values: number[];
      dates: string[];
      debitoCount: number;
      creditoCount: number;
    };
    insights: {
      type: "insight" | "warning" | "opportunity" | "recommendation";
      message: string;
    }[];
  }>(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertReportSchema = createInsertSchema(reports).omit({
  id: true,
  createdAt: true,
});

export type Report = typeof reports.$inferSelect;
export type InsertReport = z.infer<typeof insertReportSchema>;

export type AnalysisResult = NonNullable<Report["analysis"]>;
