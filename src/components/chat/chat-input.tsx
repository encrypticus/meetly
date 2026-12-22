"use client";

import { useRef, useEffect, useCallback, useState, KeyboardEvent } from "react";
import { ArrowUp, X } from "lucide-react";
import { cn } from "cn";
import {
  EMPTY_TRANSCRIPT_MESSAGE,
  MAX_TRANSCRIPT_LENGTH,
} from "@/lib/api/request-schemas";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const WARN_THRESHOLD = Math.floor(MAX_TRANSCRIPT_LENGTH * 0.9);  // 27 000
const ERROR_THRESHOLD = Math.floor(MAX_TRANSCRIPT_LENGTH * 0.95); // 28 500

export function ChatInput({ value, onChange, onSubmit, isLoading }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [showEmptyError, setShowEmptyError] = useState(false);
  const charCount = value.length;
  const isEmpty = value.trim().length === 0;
  const isOverLimit = charCount > MAX_TRANSCRIPT_LENGTH;
  const canAttemptSubmit = !isLoading && !isOverLimit;
  const canSubmit = canAttemptSubmit && !isEmpty;
  const showEmptyMessage = showEmptyError || (value.length > 0 && isEmpty);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, [value]);

  const handleSubmitAttempt = useCallback(() => {
    if (!canAttemptSubmit) return;
    if (isEmpty) {
      setShowEmptyError(true);
      textareaRef.current?.focus();
      return;
    }
    setShowEmptyError(false);
    onSubmit();
  }, [canAttemptSubmit, isEmpty, onSubmit]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSubmitAttempt();
      }
    },
    [handleSubmitAttempt],
  );

  const handleChange = (nextValue: string) => {
    if (nextValue.trim().length > 0) {
      setShowEmptyError(false);
    }
    onChange(nextValue);
  };

  const handleClear = () => {
    setShowEmptyError(false);
    onChange("");
    textareaRef.current?.focus();
  };

  const counterClass =
    isOverLimit
      ? "text-destructive font-medium"
      : charCount >= ERROR_THRESHOLD
        ? "text-orange-500"
        : charCount >= WARN_THRESHOLD
          ? "text-yellow-400"
          : "text-muted-foreground";

  return (
    <div className="px-4 pb-4 pt-2">
      <div
        className={cn(
          "relative rounded-2xl border bg-card shadow-sm transition-colors",
          isOverLimit
            ? "border-destructive/50 focus-within:border-destructive"
            : "border-border focus-within:border-primary/50 focus-within:shadow-[0_0_0_3px_rgba(82,111,228,0.08)]",
        )}
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Вставьте расшифровку встречи..."
          disabled={isLoading}
          rows={1}
          aria-label="Стенограмма встречи"
          aria-describedby={showEmptyMessage ? "empty-transcript-error char-counter" : "char-counter"}
          aria-invalid={showEmptyMessage || isOverLimit}
          className={cn(
            "w-full resize-none bg-transparent px-4 pt-3 pb-10 text-sm text-foreground",
            "placeholder:text-muted-foreground/70 outline-none",
            "min-h-[52px] max-h-[200px] overflow-y-auto",
            "disabled:cursor-not-allowed disabled:opacity-60",
            "leading-relaxed",
          )}
        />

        {/* Bottom toolbar */}
        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-3 pb-2.5 pointer-events-none">
          {/* Char counter */}
          <span
            id="char-counter"
            className={cn("text-xs select-none pointer-events-none", counterClass)}
          >
            {isOverLimit
              ? `Превышен лимит на ${charCount - MAX_TRANSCRIPT_LENGTH} символов`
              : `${charCount.toLocaleString("ru")} / ${MAX_TRANSCRIPT_LENGTH.toLocaleString("ru")}`}
          </span>

          <div className="flex items-center gap-1.5 pointer-events-auto">
            {/* Clear button — visible only when there's text */}
            {value.length > 0 && !isLoading && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Очистить поле"
                className="size-6 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            )}

            {/* Submit button */}
            <button
              type="button"
              onClick={handleSubmitAttempt}
              disabled={!canAttemptSubmit}
              aria-label="Отправить на анализ"
              className={cn(
                "size-7 rounded-full flex items-center justify-center transition-colors",
                canSubmit
                  ? "bg-primary text-primary-foreground hover:bg-primary-hover"
                  : "bg-secondary text-muted-foreground",
                !canAttemptSubmit && "cursor-not-allowed",
              )}
            >
              <ArrowUp className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {showEmptyMessage && (
        <p id="empty-transcript-error" role="alert" className="mt-1.5 px-1 text-xs text-destructive">
          {EMPTY_TRANSCRIPT_MESSAGE}
        </p>
      )}

      {/* Over-limit error message */}
      {isOverLimit && (
        <p role="alert" className="mt-1.5 px-1 text-xs text-destructive">
          Стенограмма слишком длинная. Максимум — {MAX_TRANSCRIPT_LENGTH.toLocaleString("ru")} символов.
        </p>
      )}
    </div>
  );
}
