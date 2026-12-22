"use client";

import { useEffect, useRef } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { WelcomeScreen } from "./welcome-screen";
import { ChatMessage } from "./chat-message";
import { LoadingIndicator } from "./loading-indicator";
import { ErrorMessage } from "./error-message";
import { MeetingResult } from "@/components/meeting/meeting-result";
import { ChatInput } from "./chat-input";
import type { AnalysisState } from "@/types/meeting";

interface ChatContainerProps {
  state: AnalysisState;
  /** The transcript shown as the user message bubble (may differ from inputValue after success) */
  messageTranscript: string;
  /** The current value of the input field */
  inputValue: string;
  onTranscriptChange: (value: string) => void;
  onSubmit: () => void;
  onRetry: () => void;
}

export function ChatContainer({
  state,
  messageTranscript,
  inputValue,
  onTranscriptChange,
  onSubmit,
  onRetry,
}: ChatContainerProps) {
  const { status, result, errorMessage } = state;
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when content changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [status]);

  const showMessages =
    status === "loading" || status === "success" || status === "error";

  return (
    <div className="flex flex-col h-full">
      {/* Messages area */}
      <div className="flex-1 min-h-0 overflow-hidden">
        {!showMessages ? (
          // Welcome screen (idle / input state)
          <WelcomeScreen />
        ) : (
          <ScrollArea className="h-full">
            <div className="max-w-2xl mx-auto px-4 pt-6 pb-4 space-y-4">
              {/* User message */}
              <ChatMessage transcript={messageTranscript} />

              {/* Loading indicator */}
              {status === "loading" && <LoadingIndicator />}

              {/* Error */}
              {status === "error" && errorMessage && (
                <ErrorMessage message={errorMessage} onRetry={onRetry} />
              )}

              {/* Result */}
              {status === "success" && result && (
                <MeetingResult result={result} />
              )}

              {/* Scroll anchor */}
              <div ref={bottomRef} />
            </div>
          </ScrollArea>
        )}
      </div>

      {/* Input — always visible */}
      <div className="shrink-0 max-w-2xl mx-auto w-full">
        <ChatInput
          value={inputValue}
          onChange={onTranscriptChange}
          onSubmit={onSubmit}
          isLoading={status === "loading"}
        />
      </div>
    </div>
  );
}
