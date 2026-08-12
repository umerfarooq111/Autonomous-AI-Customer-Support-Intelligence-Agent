import { z } from 'zod';

export const IntentInsightSchema = z.object({
  intent: z.string().describe('Concise, dynamic name of the discovered intent'),
});

export const CustomerInsightReportSchema = z.object({
  intents: z.array(IntentInsightSchema).describe('List of discovered customer intents'),
});

export type CustomerInsightReport = z.infer<typeof CustomerInsightReportSchema>;
