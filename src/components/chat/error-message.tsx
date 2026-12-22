import { AlertCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="flex items-start gap-3 px-4 py-3 rounded-xl bg-destructive/8 border border-destructive/20 text-destructive">
      <AlertCircle className="size-4 mt-0.5 shrink-0" aria-hidden="true" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium mb-1">Ошибка</p>
        <p className="text-sm opacity-80">{message}</p>
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={onRetry}
        className="shrink-0 text-destructive hover:text-destructive hover:bg-destructive/10 gap-1.5 h-8 px-2"
        aria-label="Повторить запрос"
      >
        <RotateCcw className="size-3.5" />
        <span className="text-xs">Повторить</span>
      </Button>
    </div>
  );
}
