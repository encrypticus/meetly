interface ChatMessageProps {
  transcript: string;
}

/** Bubble displaying the user's transcript */
export function ChatMessage({ transcript }: ChatMessageProps) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-4 py-3">
        <p className="text-sm text-primary-foreground whitespace-pre-wrap break-words leading-relaxed">
          {transcript}
        </p>
      </div>
    </div>
  );
}
