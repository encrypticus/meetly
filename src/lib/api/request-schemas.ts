import { z } from "zod";

export const MAX_TRANSCRIPT_LENGTH = 30_000;
export const EMPTY_TRANSCRIPT_MESSAGE = "Введите текст встречи";

export const summarizeRequestSchema = z.object({
  transcript: z
    .string()
    .max(
      MAX_TRANSCRIPT_LENGTH,
      `Стенограмма не должна превышать ${MAX_TRANSCRIPT_LENGTH} символов`,
    )
    .refine((value) => value.trim().length > 0, EMPTY_TRANSCRIPT_MESSAGE)
    .transform((value) => value.trim()),
});

export type SummarizeRequestInput = z.infer<typeof summarizeRequestSchema>;
