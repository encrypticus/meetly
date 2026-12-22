import { User, Calendar } from "lucide-react";
import type { Task } from "@/types/meeting";

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  return (
    <li className="flex items-start gap-3 py-3 border-b border-border last:border-0">
      {/* Circle bullet */}
      <div
        className="mt-0.5 size-5 rounded-full border-2 border-border shrink-0"
        aria-hidden="true"
      />

      <div className="flex-1 min-w-0">
        <p className="text-sm text-foreground leading-snug">{task.description}</p>

        {/* Assignee and deadline — only if present */}
        {(task.assignee || task.deadline) && (
          <div className="flex flex-wrap gap-3 mt-1.5">
            {task.assignee && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <User className="size-3 shrink-0" aria-hidden="true" />
                {task.assignee}
              </span>
            )}
            {task.deadline && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="size-3 shrink-0" aria-hidden="true" />
                {task.deadline}
              </span>
            )}
          </div>
        )}
      </div>
    </li>
  );
}
