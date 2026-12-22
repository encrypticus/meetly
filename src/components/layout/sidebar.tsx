"use client";

import { Plus, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { SidebarNav, SidebarBottomNav } from "./sidebar-nav";
import { SidebarHistory } from "./sidebar-history";
import { SidebarUser } from "./sidebar-user";
import { cn } from "cn";

interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  selectedMockId: string | null;
  onSelectMock: (id: string) => void;
  onNewMeeting: () => void;
  scrollMode?: "history" | "all";
  className?: string;
}

export function Sidebar({
  isCollapsed,
  onToggleCollapse,
  selectedMockId,
  onSelectMock,
  onNewMeeting,
  scrollMode = "history",
  className,
}: SidebarProps) {
  const scrollAll = scrollMode === "all";

  return (
    <div
      className={cn(
        "flex flex-col h-full min-h-0 bg-sidebar border-r border-sidebar-border",
        "transition-all duration-200 ease-in-out",
        scrollAll
          ? "overflow-y-auto overscroll-contain"
          : "overflow-hidden",
        isCollapsed ? "w-16" : "w-[260px]",
        className,
      )}
    >
      {/* Header: logo + toggle */}
      <div
        className={cn(
          "flex items-center h-14 px-3 shrink-0",
          isCollapsed ? "justify-center" : "justify-between",
        )}
      >
        <div className="flex items-center gap-2">
          <div className="size-7 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <span className="text-white text-sm font-bold leading-none">M</span>
          </div>
          {!isCollapsed && (
            <span className="font-semibold text-sidebar-foreground text-base tracking-tight">
              Meetly
            </span>
          )}
        </div>

        {/* Collapse toggle — only show on desktop */}
        <Tooltip>
          <TooltipTrigger
            render={
              <button
                onClick={onToggleCollapse}
                aria-label={isCollapsed ? "Развернуть боковую панель" : "Свернуть боковую панель"}
                className={cn(
                  "hidden md:inline-flex size-7 items-center justify-center rounded-lg",
                  "text-sidebar-muted-foreground hover:text-sidebar-foreground hover:bg-sidebar-accent",
                  "transition-colors",
                  isCollapsed && "ml-auto",
                )}
              />
            }
          >
            {isCollapsed ? (
              <PanelLeftOpen className="size-4" />
            ) : (
              <PanelLeftClose className="size-4" />
            )}
          </TooltipTrigger>
          <TooltipContent side="right">
            {isCollapsed ? "Развернуть" : "Свернуть"}
          </TooltipContent>
        </Tooltip>
      </div>

      {/* New meeting button */}
      <div className={cn("px-3 pb-3 shrink-0", isCollapsed && "px-2")}>
        {isCollapsed ? (
          <Tooltip>
            <TooltipTrigger
              render={
                <button
                  onClick={onNewMeeting}
                  aria-label="Новая встреча"
                  className="w-full flex items-center justify-center h-9 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                />
              }
            >
              <Plus className="size-4" />
            </TooltipTrigger>
            <TooltipContent side="right">Новая встреча</TooltipContent>
          </Tooltip>
        ) : (
          <Button
            className="w-full justify-start gap-2 bg-primary text-primary-foreground hover:bg-primary-hover"
            onClick={onNewMeeting}
          >
            <Plus className="size-4" />
            Новая встреча
          </Button>
        )}
      </div>

      <Separator className="bg-sidebar-border shrink-0" />

      {/* Navigation */}
      <div className="px-2 py-3 shrink-0">
        <SidebarNav isCollapsed={isCollapsed} />
      </div>

      <Separator className="bg-sidebar-border shrink-0" />

      {/* History */}
      <div
        className={cn(
          "px-2 py-3",
          scrollAll ? "shrink-0" : "flex-1 overflow-y-auto min-h-0",
        )}
      >
        <SidebarHistory
          isCollapsed={isCollapsed}
          selectedMockId={selectedMockId}
          onSelect={onSelectMock}
        />
      </div>

      <Separator className="bg-sidebar-border shrink-0" />

      {/* Bottom: settings + user */}
      <div className="px-2 pt-2 pb-1 shrink-0">
        <SidebarBottomNav isCollapsed={isCollapsed} />
      </div>
      <div className="px-1 pb-2 shrink-0">
        <SidebarUser isCollapsed={isCollapsed} />
      </div>
    </div>
  );
}
