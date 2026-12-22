"use client";

import { useReducer, useState, useCallback } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { ChatContainer } from "@/components/chat/chat-container";
import { ChatInput } from "@/components/chat/chat-input";
import { MeetingResult } from "@/components/meeting/meeting-result";
import { ScrollArea } from "@/components/ui/scroll-area";
import { analyzeMeeting } from "@/lib/api/meeting-api";
import { MOCK_MEETINGS } from "@/lib/mock-data";
import type {
  AnalysisState,
  AnalysisAction,
  MeetingAnalysis,
} from "@/types/meeting";

// ─── State machine ─────────────────────────────────────────────────────────────

const initialState: AnalysisState = {
  status: "idle",
  transcript: "",
  result: null,
  errorMessage: null,
};

function analysisReducer(
  state: AnalysisState,
  action: AnalysisAction,
): AnalysisState {
  switch (action.type) {
    case "SET_TRANSCRIPT":
      return {
        ...state,
        transcript: action.payload,
        // Clear error when user starts editing
        status: state.status === "error" ? "idle" : state.status,
        errorMessage: null,
      };

    case "SUBMIT":
      if (!state.transcript.trim()) return state;
      return { ...state, status: "loading", result: null, errorMessage: null };

    case "SUCCESS":
      return {
        ...state,
        status: "success",
        result: action.payload,
        errorMessage: null,
        transcript: "", // Clear input — submitted text is preserved in submittedTranscript
      };

    case "ERROR":
      return {
        ...state,
        status: "error",
        errorMessage: action.payload,
        // transcript preserved for retry (user doesn't lose their text)
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

// ─── Component ─────────────────────────────────────────────────────────────────

export default function Home() {
  const [state, dispatch] = useReducer(analysisReducer, initialState);
  const [selectedMockId, setSelectedMockId] = useState<string | null>(null);

  /**
   * Preserves the transcript that was submitted so we can:
   * 1. Show it as the user message bubble after input is cleared (success)
   * 2. Use it for retry on error
   */
  const [submittedTranscript, setSubmittedTranscript] = useState<string>("");

  const handleTranscriptChange = useCallback((value: string) => {
    dispatch({ type: "SET_TRANSCRIPT", payload: value });
    setSelectedMockId(null);
  }, []);

  const runAnalysis = useCallback(
    async (transcript: string) => {
      setSubmittedTranscript(transcript);
      dispatch({ type: "SUBMIT" });
      try {
        const result: MeetingAnalysis = await analyzeMeeting(transcript);
        dispatch({ type: "SUCCESS", payload: result });
      } catch (err) {
        dispatch({
          type: "ERROR",
          payload:
            err instanceof Error
              ? err.message
              : "Произошла непредвиденная ошибка. Попробуйте ещё раз.",
        });
      }
    },
    [],
  );

  const handleSubmit = useCallback(() => {
    if (!state.transcript.trim() || state.status === "loading") return;
    runAnalysis(state.transcript);
  }, [state.transcript, state.status, runAnalysis]);

  const handleRetry = useCallback(() => {
    if (!submittedTranscript.trim()) return;
    runAnalysis(submittedTranscript);
  }, [submittedTranscript, runAnalysis]);

  const handleNewMeeting = useCallback(() => {
    dispatch({ type: "RESET" });
    setSelectedMockId(null);
    setSubmittedTranscript("");
  }, []);

  const handleSelectMock = useCallback((id: string) => {
    dispatch({ type: "RESET" });
    setSelectedMockId(id);
    setSubmittedTranscript("");
  }, []);

  const selectedMock = selectedMockId
    ? MOCK_MEETINGS.find((m) => m.id === selectedMockId)
    : null;

  // The transcript displayed in the user message bubble
  const messageTranscript =
    state.status === "loading" || state.status === "error" || state.status === "success"
      ? submittedTranscript
      : state.transcript;

  return (
    <AppLayout
      selectedMockId={selectedMockId}
      onSelectMock={handleSelectMock}
      onNewMeeting={handleNewMeeting}
    >
      {selectedMock ? (
        // Mock history view: show pre-analyzed result + input for new analysis
        <div className="flex flex-col h-full">
          <div className="flex-1 min-h-0 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="max-w-2xl mx-auto px-4 pt-6 pb-4 space-y-4">
                <p className="text-xs text-muted-foreground">
                  Демонстрационная запись:{" "}
                  <strong className="font-medium">{selectedMock.title}</strong>
                </p>
                <MeetingResult result={selectedMock.result} />
              </div>
            </ScrollArea>
          </div>
          <div className="shrink-0 max-w-2xl mx-auto w-full">
            <ChatInput
              value={state.transcript}
              onChange={handleTranscriptChange}
              onSubmit={handleSubmit}
              isLoading={false}
            />
          </div>
        </div>
      ) : (
        <ChatContainer
          state={state}
          messageTranscript={messageTranscript}
          inputValue={state.transcript}
          onTranscriptChange={handleTranscriptChange}
          onSubmit={handleSubmit}
          onRetry={handleRetry}
        />
      )}
    </AppLayout>
  );
}
