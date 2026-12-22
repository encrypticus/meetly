import { describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppLayout } from "../app-layout";
import { TooltipProvider } from "@/components/ui/tooltip";

function renderLayout() {
  return render(
    <TooltipProvider>
      <AppLayout
        selectedMockId={null}
        onSelectMock={vi.fn()}
        onNewMeeting={vi.fn()}
      >
        <div>content</div>
      </AppLayout>
    </TooltipProvider>,
  );
}

describe("AppLayout mobile menu", () => {
  it("opens a scrollable menu with history and account sections", async () => {
    const user = userEvent.setup();
    renderLayout();

    await user.click(screen.getByRole("button", { name: "Открыть меню" }));

    const dialog = screen.getByRole("dialog", { name: "Меню" });
    expect(within(dialog).getByText("Недавние")).toBeInTheDocument();
    expect(within(dialog).getByText("Планирование релиза")).toBeInTheDocument();
    expect(within(dialog).getByText("user@example.com")).toBeInTheDocument();
    expect(dialog.querySelector(".overflow-y-auto")).not.toBeNull();
    expect(document.querySelector("[data-slot='sheet-overlay']")).not.toBeNull();
    expect(dialog.className).toContain("data-[side=left]:w-[min(260px,100vw)]");
    expect(dialog.className).not.toContain("data-[side=left]:w-3/4");
    expect(dialog.querySelector(".w-full")).not.toBeNull();
  });
});
