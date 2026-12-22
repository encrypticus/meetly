import type { AIProvider } from "@/lib/ai/ai-provider";
import type { MeetingAnalysis } from "@/types/meeting";

/**
 * AIService is the single entry point for AI operations.
 * It delegates to the injected AIProvider — the route handler
 * never knows which provider is being used.
 */
export class AIService {
  constructor(private readonly provider: AIProvider) {}

  async analyzeMeeting(transcript: string): Promise<MeetingAnalysis> {
    return this.provider.analyzeMeeting(transcript);
  }
}
