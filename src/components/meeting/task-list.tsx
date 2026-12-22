import { CheckSquare } from "lucide-react";
import { TaskItem } from "./task-item";
import type { Task } from "@/types/meeting";

interface TaskListProps {
  tasks: Task[];
}

export function TaskList({ tasks }: TaskListProps) {
  return (
    <section
      className="rounded-xl border border-border bg-card overflow-hidden"
      aria-label="Задачи"
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-secondary/40">
        <CheckSquare className="size-4 text-primary" aria-hidden="true" />
        <h3 className="text-sm font-semibold text-foreground">Задачи</h3>
        {tasks.length > 0 && (
          <span className="ml-auto text-xs font-medium text-muted-foreground">
            {tasks.length}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="px-4">
        {tasks.length === 0 ? (
          <p className="py-4 text-sm text-muted-foreground">
            На встрече не было выявлено согласованных задач
          </p>
        ) : (
          <ul>
            {tasks.map((task) => (
              <TaskItem key={task.id} task={task} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
