import { MeetingSummary } from "./meeting-summary";
import { TaskList } from "./task-list";
import { ResultActions } from "./result-actions";
import type { MeetingAnalysis } from "@/types/meeting";

interface MeetingResultProps {
  result: MeetingAnalysis;
}

export function MeetingResult({ result }: MeetingResultProps) {
  return (
    <div className="space-y-4">
      <MeetingSummary summary={result.summary} />
      <TaskList tasks={result.tasks} />
      <ResultActions result={result} />
    </div>
  );
}
