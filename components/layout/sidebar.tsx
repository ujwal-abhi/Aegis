"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Sparkles,
  Wallet,
  HeartPulse,
  CalendarDays,
  CheckSquare,
  NotebookPen,
  FolderClosed,
  ShieldCheck,
  Target,
  Plane,
  BookOpen,
  Users,
  ChevronsLeft,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/ui-store";
import { user } from "@/data/dummy";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/chat", label: "AI Assistant", icon: Sparkles },
  { href: "/finance", label: "Finance", icon: Wallet },
  { href: "/health", label: "Health", icon: HeartPulse },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/tasks", label: "Tasks", icon: CheckSquare },
  { href: "/journal", label: "Journal", icon: NotebookPen },
  { href: "/documents", label: "Documents", icon: FolderClosed },
  { href: "/vault", label: "Vault", icon: ShieldCheck },
  { href: "/goals", label: "Goals", icon: Target },
  { href: "/travel", label: "Travel", icon: Plane },
  { href: "/contacts", label: "Contacts", icon: Users },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 76 : 248 }}
      transition={{ type: "spring", stiffness: 300, damping: 32 }}
      className="relative hidden shrink-0 flex-col border-r border-border-subtle bg-surface/60 backdrop-blur-xl md:flex"
    >
      <div className="flex h-16 items-center gap-2.5 px-5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-white">
          <BookOpen className="h-4 w-4" />
        </div>
        {!sidebarCollapsed && (
          <span className="text-[15px] font-semibold tracking-tight">Aegis</span>
        )}
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-2">
        {nav.map((item) => {
          const active = pathname?.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active ? "text-foreground" : "text-muted hover:text-foreground hover:bg-surface-2"
              )}
            >
              {active && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl bg-surface-2"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <Icon className="relative z-10 h-[18px] w-[18px] shrink-0" />
              {!sidebarCollapsed && <span className="relative z-10 truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-0.5 px-3 pb-3">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
        >
          <Settings className="h-[18px] w-[18px] shrink-0" />
          {!sidebarCollapsed && <span>Settings</span>}
        </Link>

        <button
          onClick={toggleSidebar}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
        >
          <ChevronsLeft className={cn("h-[18px] w-[18px] shrink-0 transition-transform", sidebarCollapsed && "rotate-180")} />
          {!sidebarCollapsed && <span>Collapse</span>}
        </button>

        <div className="mt-2 flex items-center gap-2.5 rounded-xl px-3 py-2">
          <Avatar className="h-8 w-8">
            <AvatarFallback>MW</AvatarFallback>
          </Avatar>
          {!sidebarCollapsed && (
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium">{user.name}</p>
              <p className="truncate text-[11px] text-muted">{user.plan}</p>
            </div>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
