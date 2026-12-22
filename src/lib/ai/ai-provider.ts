import type { MeetingAnalysis } from "@/types/meeting";

/**
 * Minimal abstraction layer for AI providers.
 *
 * The only implementation for MVP is DeepSeekProvider.
 * To swap providers, implement this interface and inject
 * the new instance into AIService — no business logic changes needed.
 */
export interface AIProvider {
  analyzeMeeting(transcript: string): Promise<MeetingAnalysis>;
}
