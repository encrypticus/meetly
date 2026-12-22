import { z } from "zod";

/**
 * Zod schema for validating the raw JSON response from DeepSeek.
 *
 * Rules from ТЗ §18.5:
 * - summary: required, non-empty string
 * - tasks: array (can be empty)
 * - assignee / deadline: string or null — never fabricated
 */
export const taskSchema = z.object({
  description: z.string().min(1),
  assignee: z.string().nullable(),
  deadline: z.string().nullable(),
});

export const meetingAnalysisSchema = z.object({
  summary: z.string().min(1),
  tasks: z.array(taskSchema),
});

export type RawMeetingAnalysis = z.infer<typeof meetingAnalysisSchema>;
