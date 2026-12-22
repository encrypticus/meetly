"use client";

import { useState, useCallback } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { MeetingAnalysis } from "@/types/meeting";

interface ResultActionsProps {
  result: MeetingAnalysis;
}

type CopyTarget = "summary" | "tasks" | "all";

function formatTasksForCopy(result: MeetingAnalysis): string {
  if (result.tasks.length === 0) {
    return "На встрече не было выявлено согласованных задач";
  }
  return result.tasks
    .map((task, i) => {
      let line = `${i + 1}. ${task.description}`;
      if (task.assignee) line += `\n   Ответственный: ${task.assignee}`;
      if (task.deadline) line += `\n   Срок: ${task.deadline}`;
      return line;
    })
    .join("\n");
}

function formatAllForCopy(result: MeetingAnalysis): string {
  return `КРАТКОЕ СОДЕРЖАНИЕ\n${result.summary}\n\nЗАДАЧИ\n${formatTasksForCopy(result)}`;
}

export function ResultActions({ result }: ResultActionsProps) {
  const [copied, setCopied] = useState<CopyTarget | null>(null);

  const handleCopy = useCallback(
    async (target: CopyTarget) => {
      let text = "";
      if (target === "summary") text = result.summary;
      else if (target === "tasks") text = formatTasksForCopy(result);
      else text = formatAllForCopy(result);

      try {
        await navigator.clipboard.writeText(text);
        setCopied(target);
        setTimeout(() => setCopied(null), 2000);
      } catch {
        // Clipboard API might fail in some contexts — silently ignore
      }
    },
    [result],
  );

  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Действия с результатом"
    >
      <CopyButton
        label="Копировать резюме"
        isCopied={copied === "summary"}
        onClick={() => handleCopy("summary")}
      />
      <CopyButton
        label="Копировать задачи"
        isCopied={copied === "tasks"}
        onClick={() => handleCopy("tasks")}
      />
      <CopyButton
        label="Копировать всё"
        isCopied={copied === "all"}
        onClick={() => handleCopy("all")}
      />
    </div>
  );
}

function CopyButton({
  label,
  isCopied,
  onClick,
}: {
  label: string;
  isCopied: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onClick}
      className="gap-1.5 text-xs h-8 border-border text-muted-foreground hover:text-foreground transition-all"
      aria-label={isCopied ? "Скопировано!" : label}
    >
      {isCopied ? (
        <Check className="size-3.5 text-green-400" aria-hidden="true" />
      ) : (
        <Copy className="size-3.5" aria-hidden="true" />
      )}
      {isCopied ? "Скопировано!" : label}
    </Button>
  );
}
