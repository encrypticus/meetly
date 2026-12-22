import { NextRequest, NextResponse } from "next/server";
import { AIService } from "@/lib/ai/ai-service";
import { DeepSeekProvider } from "@/lib/ai/providers/deepseek.provider";
import { summarizeRequestSchema, MAX_TRANSCRIPT_LENGTH } from "@/lib/api/request-schemas";
import {
  AppError,
  errorCodeToStatus,
  errorCodeToUserMessage,
} from "@/lib/errors";
import type { SummarizeResponse } from "@/types/meeting";

// Instantiate once per module — reused across requests in the same worker
const aiService = new AIService(new DeepSeekProvider());

export async function POST(request: NextRequest): Promise<NextResponse<SummarizeResponse>> {
  // Parse body
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: { code: "INVALID_REQUEST", message: "Некорректное тело запроса" } },
      { status: 400 },
    );
  }

  // Validate request with Zod
  const validation = summarizeRequestSchema.safeParse(body);
  if (!validation.success) {
    const issue = validation.error.issues[0];

    // Distinguish between empty input and length violation
    const isTooLong =
      typeof (body as Record<string, unknown>)?.transcript === "string" &&
      ((body as Record<string, unknown>).transcript as string).length > MAX_TRANSCRIPT_LENGTH;

    if (isTooLong) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "TRANSCRIPT_TOO_LONG",
            message: `Стенограмма слишком длинная. Максимальная длина — ${MAX_TRANSCRIPT_LENGTH} символов.`,
          },
        },
        { status: 413 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: {
          code: "INVALID_REQUEST",
          message: issue?.message ?? "Некорректный запрос",
        },
      },
      { status: 400 },
    );
  }

  // Call AI service
  try {
    const result = await aiService.analyzeMeeting(validation.data.transcript);
    return NextResponse.json({ success: true, data: result });
  } catch (err) {
    if (err instanceof AppError) {
      const status = errorCodeToStatus(err.code);
      const message = errorCodeToUserMessage(err.code);

      // Log internal error server-side only
      console.error(`[summarize] AppError ${err.code}:`, err.message, err.cause);

      return NextResponse.json(
        { success: false, error: { code: err.code, message } },
        { status },
      );
    }

    // Unexpected error — don't leak details to client
    console.error("[summarize] Unexpected error:", err);
    return NextResponse.json(
      {
        success: false,
        error: { code: "UNKNOWN", message: "Произошла непредвиденная ошибка. Попробуйте ещё раз." },
      },
      { status: 500 },
    );
  }
}
