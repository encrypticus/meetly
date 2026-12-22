export function LoadingIndicator() {
  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-card border border-border w-fit"
      role="status"
      aria-live="polite"
      aria-label="Анализирую встречу..."
    >
      {/* Animated dots */}
      <div className="flex gap-1" aria-hidden="true">
        <span className="size-2 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]" />
        <span className="size-2 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]" />
        <span className="size-2 rounded-full bg-primary animate-bounce" />
      </div>
      <span className="text-sm text-muted-foreground">Анализирую встречу...</span>
    </div>
  );
}
