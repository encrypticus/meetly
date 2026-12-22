// ─── Domain types ─────────────────────────────────────────────────────────────

export interface Task {
  id: string;
  description: string;
  assignee: string | null;
  deadline: string | null;
}

export interface MeetingAnalysis {
  summary: string;
  tasks: Task[];
}

// ─── App state machine ────────────────────────────────────────────────────────

export type AnalysisStatus = "idle" | "loading" | "success" | "error";

export interface AnalysisState {
  status: AnalysisStatus;
  /** Preserves transcript across loading/error states so the user never loses input */
  transcript: string;
  result: MeetingAnalysis | null;
  errorMessage: string | null;
}

export type AnalysisAction =
  | { type: "SET_TRANSCRIPT"; payload: string }
  | { type: "SUBMIT" }
  | { type: "SUCCESS"; payload: MeetingAnalysis }
  | { type: "ERROR"; payload: string }
  | { type: "RESET" };

// ─── Mock history ─────────────────────────────────────────────────────────────

export interface MockMeeting {
  id: string;
  title: string;
  transcript: string;
  result: MeetingAnalysis;
}

// ─── API contract ─────────────────────────────────────────────────────────────

export interface SummarizeRequest {
  transcript: string;
}

export interface SummarizeSuccessResponse {
  success: true;
  data: MeetingAnalysis;
}

export interface SummarizeErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

export type SummarizeResponse = SummarizeSuccessResponse | SummarizeErrorResponse;
