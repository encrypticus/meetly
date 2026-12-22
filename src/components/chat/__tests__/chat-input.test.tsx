import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ChatInput } from "../chat-input";
import { MAX_TRANSCRIPT_LENGTH } from "@/lib/api/request-schemas";

function setup(overrides: Partial<React.ComponentProps<typeof ChatInput>> = {}) {
  const onChange = vi.fn();
  const onSubmit = vi.fn();
  render(
    <ChatInput
      value=""
      onChange={onChange}
      onSubmit={onSubmit}
      isLoading={false}
      {...overrides}
    />,
  );
  return { onChange, onSubmit };
}

describe("ChatInput", () => {
  it("renders textarea with correct placeholder", () => {
    setup();
    expect(
      screen.getByPlaceholderText("Вставьте расшифровку встречи..."),
    ).toBeInTheDocument();
  });

  it("explains that text is required when empty submit is attempted", async () => {
    const { onSubmit } = setup({ value: "" });
    const submitBtn = screen.getByRole("button", { name: "Отправить на анализ" });
    await userEvent.click(submitBtn);
    expect(screen.getByRole("alert")).toHaveTextContent("Введите текст встречи");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("explains that text is required when value is only whitespace", () => {
    setup({ value: "   \n  " });
    expect(screen.getByRole("alert")).toHaveTextContent("Введите текст встречи");
  });

  it("does not submit whitespace-only input", async () => {
    const { onSubmit } = setup({ value: "   \n  " });
    const submitBtn = screen.getByRole("button", { name: "Отправить на анализ" });
    await userEvent.click(submitBtn);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("submit button is enabled when value has content", () => {
    setup({ value: "Текст стенограммы" });
    const submitBtn = screen.getByRole("button", { name: "Отправить на анализ" });
    expect(submitBtn).not.toBeDisabled();
  });

  it("submit button is disabled while loading", () => {
    setup({ value: "Текст", isLoading: true });
    const submitBtn = screen.getByRole("button", { name: "Отправить на анализ" });
    expect(submitBtn).toBeDisabled();
  });

  it("textarea is disabled while loading", () => {
    setup({ isLoading: true });
    const textarea = screen.getByRole("textbox");
    expect(textarea).toBeDisabled();
  });

  it("calls onSubmit when submit button is clicked", async () => {
    const { onSubmit } = setup({ value: "Текст стенограммы" });
    const submitBtn = screen.getByRole("button", { name: "Отправить на анализ" });
    await userEvent.click(submitBtn);
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it("calls onSubmit on Enter key", async () => {
    const { onSubmit } = setup({ value: "Текст" });
    const textarea = screen.getByRole("textbox");
    await userEvent.click(textarea);
    await userEvent.keyboard("{Enter}");
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it("does NOT call onSubmit on Enter when value is empty", async () => {
    const { onSubmit } = setup({ value: "" });
    const textarea = screen.getByRole("textbox");
    await userEvent.click(textarea);
    await userEvent.keyboard("{Enter}");
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("Введите текст встречи");
  });

  it("does NOT call onSubmit on Shift+Enter", async () => {
    const { onSubmit } = setup({ value: "Текст" });
    const textarea = screen.getByRole("textbox");
    await userEvent.click(textarea);
    await userEvent.keyboard("{Shift>}{Enter}{/Shift}");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("shows character count", () => {
    setup({ value: "Привет" });
    expect(screen.getByText(/6\s*\/\s*30/)).toBeInTheDocument();
  });

  it("shows over-limit error when text exceeds limit", () => {
    const longText = "а".repeat(MAX_TRANSCRIPT_LENGTH + 1);
    setup({ value: longText });
    expect(
      screen.getByText(/Стенограмма слишком длинная/),
    ).toBeInTheDocument();
  });

  it("submit button is disabled when over limit", () => {
    const longText = "а".repeat(MAX_TRANSCRIPT_LENGTH + 1);
    setup({ value: longText });
    const submitBtn = screen.getByRole("button", { name: "Отправить на анализ" });
    expect(submitBtn).toBeDisabled();
  });

  it("shows clear button when value is not empty", () => {
    setup({ value: "Текст" });
    expect(screen.getByRole("button", { name: "Очистить поле" })).toBeInTheDocument();
  });

  it("does NOT show clear button when value is empty", () => {
    setup({ value: "" });
    expect(screen.queryByRole("button", { name: "Очистить поле" })).not.toBeInTheDocument();
  });

  it("calls onChange with empty string when clear button clicked", async () => {
    const { onChange } = setup({ value: "Текст" });
    const clearBtn = screen.getByRole("button", { name: "Очистить поле" });
    await userEvent.click(clearBtn);
    expect(onChange).toHaveBeenCalledWith("");
  });
});
