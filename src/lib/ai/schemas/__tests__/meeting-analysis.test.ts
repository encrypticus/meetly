import { describe, it, expect } from "vitest";
import { meetingAnalysisSchema } from "../meeting-analysis.schema";

describe("meetingAnalysisSchema", () => {
  it("accepts valid response with tasks", () => {
    const input = {
      summary: "Команда обсудила релиз и распределила задачи.",
      tasks: [
        { description: "Подготовить макет", assignee: "Анна", deadline: "15 января" },
        { description: "Написать тесты", assignee: null, deadline: null },
      ],
    };
    const result = meetingAnalysisSchema.safeParse(input);
    expect(result.success).toBe(true);
  });

  it("accepts valid response with empty tasks", () => {
    const input = {
      summary: "Информационная встреча, задачи не назначались.",
      tasks: [],
    };
    const result = meetingAnalysisSchema.safeParse(input);
    expect(result.success).toBe(true);
  });

  it("accepts tasks with null assignee and deadline", () => {
    const input = {
      summary: "Краткое содержание.",
      tasks: [{ description: "Задача без деталей", assignee: null, deadline: null }],
    };
    const result = meetingAnalysisSchema.safeParse(input);
    expect(result.success).toBe(true);
  });

  it("rejects when summary is missing", () => {
    const input = { tasks: [] };
    const result = meetingAnalysisSchema.safeParse(input);
    expect(result.success).toBe(false);
  });

  it("rejects when summary is empty string", () => {
    const input = { summary: "", tasks: [] };
    const result = meetingAnalysisSchema.safeParse(input);
    expect(result.success).toBe(false);
  });

  it("rejects when tasks is missing", () => {
    const input = { summary: "Краткое содержание." };
    const result = meetingAnalysisSchema.safeParse(input);
    expect(result.success).toBe(false);
  });

  it("rejects task with empty description", () => {
    const input = {
      summary: "Краткое содержание.",
      tasks: [{ description: "", assignee: null, deadline: null }],
    };
    const result = meetingAnalysisSchema.safeParse(input);
    expect(result.success).toBe(false);
  });

  it("rejects task when assignee is undefined instead of null", () => {
    const input = {
      summary: "Краткое содержание.",
      tasks: [{ description: "Задача", assignee: undefined, deadline: null }],
    };
    const result = meetingAnalysisSchema.safeParse(input);
    // zod treats missing field as undefined — should fail since assignee is required (null allowed, missing not)
    expect(result.success).toBe(false);
  });

  it("rejects non-array tasks", () => {
    const input = {
      summary: "Краткое содержание.",
      tasks: "not an array",
    };
    const result = meetingAnalysisSchema.safeParse(input);
    expect(result.success).toBe(false);
  });
});
