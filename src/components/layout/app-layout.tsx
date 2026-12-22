"use client";

import { useState } from "react";
import { Sidebar } from "./sidebar";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

interface AppLayoutProps {
  children: React.ReactNode;
  selectedMockId: string | null;
  onSelectMock: (id: string) => void;
  onNewMeeting: () => void;
}

export function AppLayout({
  children,
  selectedMockId,
  onSelectMock,
  onNewMeeting,
}: AppLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="flex h-dvh bg-background">
      {/* Desktop Sidebar */}
      <aside
        className="hidden md:flex flex-shrink-0 h-full"
        style={{ width: isCollapsed ? 64 : 260 }}
      >
        <Sidebar
          isCollapsed={isCollapsed}
          onToggleCollapse={() => setIsCollapsed((v) => !v)}
          selectedMockId={selectedMockId}
          onSelectMock={onSelectMock}
          onNewMeeting={onNewMeeting}
        />
      </aside>

      {/* Mobile Sidebar via Sheet */}
      <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
        <SheetContent
          side="left"
          className="gap-0 p-0 w-[min(260px,100vw)] max-w-[min(260px,100vw)] overflow-hidden"
        >
          <SheetTitle className="sr-only">Меню</SheetTitle>
          <Sidebar
            isCollapsed={false}
            onToggleCollapse={() => {}}
            selectedMockId={selectedMockId}
            onSelectMock={(id) => {
              onSelectMock(id);
              setIsMobileOpen(false);
            }}
            onNewMeeting={() => {
              onNewMeeting();
              setIsMobileOpen(false);
            }}
            scrollMode="all"
          />
        </SheetContent>
      </Sheet>

      {/* Main area */}
      <div className="flex flex-col flex-1 min-w-0 h-full min-h-0">
        {/* Mobile header with hamburger */}
        <header className="md:hidden flex items-center h-14 px-4 border-b border-border bg-card shrink-0">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileOpen(true)}
            aria-label="Открыть меню"
            className="mr-3"
          >
            <Menu className="size-5" />
          </Button>
          <span className="font-semibold text-foreground">Meetly</span>
        </header>

        <main className="flex-1 min-h-0 overflow-hidden">{children}</main>
      </div>
    </div>
  );
}
