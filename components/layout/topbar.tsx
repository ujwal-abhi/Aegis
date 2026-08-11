"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Search, Bell, Moon, Sun, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { useUIStore } from "@/store/ui-store";
import { notifications } from "@/data/dummy";

export function Topbar({ title }: { title: string }) {
  const { setCommandOpen } = useUIStore();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border-subtle bg-background/70 px-5 backdrop-blur-xl md:px-8">
      <h1 className="text-[17px] font-semibold tracking-tight">{title}</h1>

      <button
        onClick={() => setCommandOpen(true)}
        className="ml-2 hidden items-center gap-2 rounded-full border border-border-subtle bg-surface-2/60 px-3.5 py-1.5 text-[13px] text-muted transition hover:text-foreground sm:flex"
      >
        <Search className="h-3.5 w-3.5" />
        Search Aegis
        <kbd className="ml-3 rounded-md border border-border-subtle bg-surface px-1.5 py-0.5 text-[10px]">⌘K</kbd>
      </button>

      <div className="ml-auto flex items-center gap-2">
        <Button variant="accent" size="sm" className="hidden sm:inline-flex">
          <Plus className="h-4 w-4" /> Quick add
        </Button>

        {mounted && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </Button>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
              <Bell className="h-[18px] w-[18px]" />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-accent" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel className="flex items-center justify-between">
              Notifications
              <Badge variant="accent">{notifications.length} new</Badge>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.map((n) => (
              <DropdownMenuItem key={n.id} className="flex-col items-start gap-0.5">
                <span className="text-[13px] font-medium">{n.title}</span>
                <span className="text-[12px] text-muted">{n.body}</span>
                <span className="text-[11px] text-muted/70">{n.time}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
