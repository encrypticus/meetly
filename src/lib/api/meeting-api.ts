import type { SummarizeResponse, MeetingAnalysis } from "@/types/meeting";

/**
 * Client-side function to call the summarize API.
 * Returns MeetingAnalysis on success, throws an error with a user-facing message on failure.
 */
export async function analyzeMeeting(transcript: string): Promise<MeetingAnalysis> {
  const response = await fetch("/api/summarize", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ transcript }),
  });

  const data: SummarizeResponse = await response.json();

  if (!data.success) {
    throw new Error(data.error.message);
  }

  return data.data;
}
