import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { TaskItem } from "../task-item";
import type { Task } from "@/types/meeting";

describe("TaskItem", () => {
  const baseTask: Task = {
    id: "1",
    description: "Написать тесты",
    assignee: null,
    deadline: null,
  };

  it("renders task description", () => {
    render(<TaskItem task={baseTask} />);
    expect(screen.getByText("Написать тесты")).toBeInTheDocument();
  });

  it("does NOT render assignee field when assignee is null", () => {
    render(<TaskItem task={baseTask} />);
    // Should not show any user icon or assignee text
    expect(screen.queryByText(/ответственн/i)).not.toBeInTheDocument();
  });

  it("does NOT render deadline field when deadline is null", () => {
    render(<TaskItem task={baseTask} />);
    expect(screen.queryByText(/срок/i)).not.toBeInTheDocument();
  });

  it("renders assignee when present", () => {
    const task: Task = { ...baseTask, assignee: "Анна" };
    render(<TaskItem task={task} />);
    expect(screen.getByText("Анна")).toBeInTheDocument();
  });

  it("renders deadline when present", () => {
    const task: Task = { ...baseTask, deadline: "15 января" };
    render(<TaskItem task={task} />);
    expect(screen.getByText("15 января")).toBeInTheDocument();
  });

  it("renders both assignee and deadline when both are present", () => {
    const task: Task = { ...baseTask, assignee: "Денис", deadline: "20 января" };
    render(<TaskItem task={task} />);
    expect(screen.getByText("Денис")).toBeInTheDocument();
    expect(screen.getByText("20 января")).toBeInTheDocument();
  });
});
