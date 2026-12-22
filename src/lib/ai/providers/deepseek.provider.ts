import OpenAI from "openai";
import { AppError } from "@/lib/errors";
import type { AIProvider } from "@/lib/ai/ai-provider";
import type { MeetingAnalysis } from "@/types/meeting";
import { meetingAnalysisSchema } from "@/lib/ai/schemas/meeting-analysis.schema";
import { MEETING_ANALYSIS_SYSTEM_PROMPT } from "@/lib/ai/prompts/meeting-analysis.prompt";
import { randomUUID } from "crypto";

function getClient(): OpenAI {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    throw new AppError(
      "PROVIDER_MISCONFIGURED",
      "DEEPSEEK_API_KEY is not configured",
    );
  }
  return new OpenAI({
    apiKey,
    baseURL: "https://api.deepseek.com",
    timeout: Number(process.env.DEEPSEEK_TIMEOUT_MS ?? 30_000),
  });
}

export class DeepSeekProvider implements AIProvider {
  async analyzeMeeting(transcript: string): Promise<MeetingAnalysis> {
    const client = getClient();
    const model = process.env.DEEPSEEK_MODEL ?? "deepseek-v4-flash";

    let completion: OpenAI.Chat.Completions.ChatCompletion;

    try {
      completion = await client.chat.completions.create({
        model,
        messages: [
          { role: "system", content: MEETING_ANALYSIS_SYSTEM_PROMPT },
          { role: "user", content: transcript },
        ],
        response_format: { type: "json_object" },
        temperature: 0.1, // low temperature for consistent structured output
      });
    } catch (err) {
      // Map openai SDK errors to AppError
      if (err instanceof OpenAI.APIConnectionError) {
        throw new AppError("CONNECTION_FAILED", "Failed to connect to DeepSeek API", err);
      }
      if (err instanceof OpenAI.APIConnectionTimeoutError) {
        throw new AppError("TIMEOUT", "DeepSeek API request timed out", err);
      }
      if (err instanceof OpenAI.RateLimitError) {
        throw new AppError("RATE_LIMIT", "DeepSeek API rate limit exceeded", err);
      }
      if (err instanceof OpenAI.AuthenticationError) {
        throw new AppError("PROVIDER_MISCONFIGURED", "DeepSeek API authentication failed", err);
      }
      if (err instanceof OpenAI.APIError) {
        throw new AppError("CONNECTION_FAILED", `DeepSeek API error: ${err.status}`, err);
      }
      throw new AppError("UNKNOWN", "Unexpected error calling DeepSeek API", err);
    }

    // Extract content from response
    const content = completion.choices[0]?.message?.content;
    if (!content || content.trim() === "") {
      throw new AppError("INVALID_AI_RESPONSE", "DeepSeek returned an empty response");
    }

    // Parse JSON
    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch {
      throw new AppError(
        "INVALID_AI_RESPONSE",
        "DeepSeek response is not valid JSON",
      );
    }

    // Validate with Zod schema
    const validation = meetingAnalysisSchema.safeParse(parsed);
    if (!validation.success) {
      throw new AppError(
        "INVALID_AI_RESPONSE",
        `AI response failed schema validation: ${validation.error.message}`,
      );
    }

    // Add generated IDs to tasks (model doesn't return them)
    const { summary, tasks } = validation.data;
    return {
      summary,
      tasks: tasks.map((task) => ({
        ...task,
        id: randomUUID(),
      })),
    };
  }
}
