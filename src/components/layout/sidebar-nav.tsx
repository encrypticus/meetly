import {
  CalendarDays,
  CheckSquare,
  Star,
  Settings,
} from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "cn";

interface NavItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  comingSoon?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { icon: CalendarDays, label: "Мои встречи" },
  { icon: CheckSquare, label: "Все задачи", comingSoon: true },
  { icon: Star, label: "Избранное", comingSoon: true },
];

interface SidebarNavProps {
  isCollapsed: boolean;
}

export function SidebarNav({ isCollapsed }: SidebarNavProps) {
  return (
    <nav className="space-y-0.5">
      {NAV_ITEMS.map((item) => (
        <NavItemRow
          key={item.label}
          item={item}
          isCollapsed={isCollapsed}
          isActive={item.label === "Мои встречи"}
        />
      ))}
    </nav>
  );
}

function NavItemRow({
  item,
  isCollapsed,
  isActive,
}: {
  item: NavItem;
  isCollapsed: boolean;
  isActive: boolean;
}) {
  const Icon = item.icon;

  const baseClass = cn(
    "flex items-center rounded-lg cursor-pointer transition-colors select-none",
    isActive
      ? "bg-sidebar-accent text-sidebar-accent-foreground"
      : "text-sidebar-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
  );

  if (isCollapsed) {
    return (
      <Tooltip>
        <TooltipTrigger
          render={
            <div
              className={cn(baseClass, "justify-center px-2 py-2.5")}
              role="button"
              tabIndex={0}
              aria-label={item.label}
            />
          }
        >
          <Icon className="size-4" />
        </TooltipTrigger>
        <TooltipContent side="right">
          <span>{item.label}</span>
          {item.comingSoon && <span className="ml-1 opacity-60">(Скоро)</span>}
        </TooltipContent>
      </Tooltip>
    );
  }

  return (
    <div
      className={cn(baseClass, "gap-3 px-3 py-2.5")}
      role="button"
      tabIndex={0}
      aria-label={item.label}
    >
      <Icon className="size-4 shrink-0" />
      <span className="text-sm font-medium flex-1">{item.label}</span>
      {item.comingSoon && (
        <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-sidebar-accent/60 text-sidebar-muted-foreground">
          Скоро
        </span>
      )}
    </div>
  );
}

// Settings nav item — same but at the bottom
interface SidebarBottomNavProps {
  isCollapsed: boolean;
}

export function SidebarBottomNav({ isCollapsed }: SidebarBottomNavProps) {
  const baseClass =
    "text-sidebar-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground transition-colors cursor-pointer select-none rounded-lg";

  if (isCollapsed) {
    return (
      <Tooltip>
        <TooltipTrigger
          render={
            <div
              className={cn(baseClass, "flex justify-center px-2 py-2.5")}
              role="button"
              tabIndex={0}
              aria-label="Настройки"
            />
          }
        >
          <Settings className="size-4" />
        </TooltipTrigger>
        <TooltipContent side="right">Настройки</TooltipContent>
      </Tooltip>
    );
  }

  return (
    <div
      className={cn(baseClass, "flex items-center gap-3 px-3 py-2.5")}
      role="button"
      tabIndex={0}
      aria-label="Настройки"
    >
      <Settings className="size-4 shrink-0" />
      <span className="text-sm font-medium">Настройки</span>
    </div>
  );
}
