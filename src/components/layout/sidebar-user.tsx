import { User } from "lucide-react";
import { cn } from "cn";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface SidebarUserProps {
  isCollapsed: boolean;
}

export function SidebarUser({ isCollapsed }: SidebarUserProps) {
  if (isCollapsed) {
    return (
      <Tooltip>
        <TooltipTrigger
          render={
            <div
              className="flex justify-center px-2 py-2.5 cursor-default"
              aria-label="Аккаунт пользователя"
            />
          }
        >
          <div className="size-7 rounded-full bg-sidebar-accent flex items-center justify-center shrink-0">
            <User className="size-4 text-sidebar-muted-foreground" />
          </div>
        </TooltipTrigger>
        <TooltipContent side="right">Аккаунт</TooltipContent>
      </Tooltip>
    );
  }

  return (
    <div className={cn("flex items-center gap-3 px-3 py-2.5")}>
      <div className="size-7 rounded-full bg-sidebar-accent flex items-center justify-center shrink-0">
        <User className="size-4 text-sidebar-muted-foreground" />
      </div>
      <div className="flex flex-col min-w-0">
        <span className="text-sm font-medium text-sidebar-foreground leading-tight truncate">
          Пользователь
        </span>
        <span className="text-[11px] text-sidebar-muted-foreground truncate">
          user@example.com
        </span>
      </div>
    </div>
  );
}
