import { MOCK_MEETINGS } from "@/lib/mock-data";
import { cn } from "cn";
import { FileText } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface SidebarHistoryProps {
  isCollapsed: boolean;
  selectedMockId: string | null;
  onSelect: (id: string) => void;
}

export function SidebarHistory({
  isCollapsed,
  selectedMockId,
  onSelect,
}: SidebarHistoryProps) {
  return (
    <div>
      {!isCollapsed && (
        <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-sidebar-muted-foreground">
          Недавние
        </p>
      )}
      <div className="space-y-0.5">
        {MOCK_MEETINGS.map((meeting) => {
          const isSelected = meeting.id === selectedMockId;
          const baseClass = cn(
            "w-full flex items-center rounded-lg transition-colors text-left",
            isSelected
              ? "bg-sidebar-accent text-sidebar-accent-foreground"
              : "text-sidebar-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
          );

          if (isCollapsed) {
            return (
              <Tooltip key={meeting.id}>
                <TooltipTrigger
                  render={
                    <button
                      onClick={() => onSelect(meeting.id)}
                      className={cn(baseClass, "justify-center px-2 py-2")}
                      aria-label={meeting.title}
                      aria-current={isSelected ? "true" : undefined}
                    />
                  }
                >
                  <FileText className="size-4 shrink-0" />
                </TooltipTrigger>
                <TooltipContent side="right">{meeting.title}</TooltipContent>
              </Tooltip>
            );
          }

          return (
            <button
              key={meeting.id}
              onClick={() => onSelect(meeting.id)}
              className={cn(baseClass, "gap-3 px-3 py-2")}
              aria-label={meeting.title}
              aria-current={isSelected ? "true" : undefined}
            >
              <FileText className="size-4 shrink-0" />
              <span className="text-sm truncate">{meeting.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
