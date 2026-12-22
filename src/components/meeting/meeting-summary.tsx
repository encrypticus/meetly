import { AlignLeft } from "lucide-react";

interface MeetingSummaryProps {
  summary: string;
}

export function MeetingSummary({ summary }: MeetingSummaryProps) {
  return (
    <section
      className="rounded-xl border border-border bg-card overflow-hidden"
      aria-label="Краткое содержание"
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-secondary/40">
        <AlignLeft className="size-4 text-primary" aria-hidden="true" />
        <h3 className="text-sm font-semibold text-foreground">Краткое содержание</h3>
      </div>

      {/* Summary text */}
      <div className="px-4 py-4">
        <p className="text-sm text-foreground leading-relaxed">{summary}</p>
      </div>
    </section>
  );
}
