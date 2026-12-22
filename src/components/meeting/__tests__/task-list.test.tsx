import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { TaskList } from "../task-list";
import type { Task } from "@/types/meeting";

const mockTasks: Task[] = [
  { id: "1", description: "Задача первая", assignee: "Анна", deadline: null },
  { id: "2", description: "Задача вторая", assignee: null, deadline: "15 января" },
];

describe("TaskList", () => {
  it("renders all tasks", () => {
    render(<TaskList tasks={mockTasks} />);
    expect(screen.getByText("Задача первая")).toBeInTheDocument();
    expect(screen.getByText("Задача вторая")).toBeInTheDocument();
  });

  it("shows empty state message when tasks array is empty", () => {
    render(<TaskList tasks={[]} />);
    expect(
      screen.getByText("На встрече не было выявлено согласованных задач"),
    ).toBeInTheDocument();
  });

  it("shows task count when tasks are present", () => {
    render(<TaskList tasks={mockTasks} />);
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("does NOT show task count when no tasks", () => {
    render(<TaskList tasks={[]} />);
    // Count element should not be rendered
    expect(screen.queryByText("0")).not.toBeInTheDocument();
  });
});
