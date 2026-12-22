export type ErrorCode =
  | "CONNECTION_FAILED"
  | "TIMEOUT"
  | "RATE_LIMIT"
  | "INVALID_AI_RESPONSE"
  | "PROVIDER_MISCONFIGURED"
  | "TRANSCRIPT_TOO_LONG"
  | "INVALID_REQUEST"
  | "UNKNOWN";

export class AppError extends Error {
  constructor(
    public readonly code: ErrorCode,
    message: string,
    public readonly cause?: unknown,
  ) {
    super(message);
    this.name = "AppError";
  }
}

/** Map AppError codes to HTTP status codes for the API route */
export function errorCodeToStatus(code: ErrorCode): number {
  switch (code) {
    case "INVALID_REQUEST":
      return 400;
    case "TRANSCRIPT_TOO_LONG":
      return 413;
    case "RATE_LIMIT":
      return 429;
    case "CONNECTION_FAILED":
    case "INVALID_AI_RESPONSE":
      return 502;
    case "TIMEOUT":
      return 504;
    case "PROVIDER_MISCONFIGURED":
    case "UNKNOWN":
    default:
      return 500;
  }
}

/** Safe user-facing messages — no internal details */
export function errorCodeToUserMessage(code: ErrorCode): string {
  switch (code) {
    case "INVALID_REQUEST":
      return "Некорректный запрос. Проверьте введённые данные.";
    case "TRANSCRIPT_TOO_LONG":
      return "Стенограмма слишком длинная. Максимальная длина — 30 000 символов.";
    case "RATE_LIMIT":
      return "Слишком много запросов. Пожалуйста, попробуйте через несколько минут.";
    case "CONNECTION_FAILED":
      return "Не удалось соединиться с AI-сервисом. Проверьте соединение и попробуйте ещё раз.";
    case "TIMEOUT":
      return "Анализ занял слишком много времени. Попробуйте ещё раз.";
    case "INVALID_AI_RESPONSE":
      return "AI вернул некорректный ответ. Попробуйте ещё раз.";
    case "PROVIDER_MISCONFIGURED":
    case "UNKNOWN":
    default:
      return "Произошла непредвиденная ошибка. Попробуйте ещё раз.";
  }
}
