"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Sparkles,
  Wallet,
  HeartPulse,
  CalendarDays,
  CheckSquare,
  FolderClosed,
  ShieldCheck,
  Plus,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";
import { useUIStore } from "@/store/ui-store";

export function CommandPalette() {
  const { commandOpen, setCommandOpen } = useUIStore();
  const router = useRouter();
  const { setTheme, theme } = useTheme();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandOpen(!commandOpen);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [commandOpen, setCommandOpen]);

  const go = (href: string) => {
    router.push(href);
    setCommandOpen(false);
  };

  return (
    <CommandDialog open={commandOpen} onOpenChange={setCommandOpen}>
      <CommandInput placeholder="Search Aegis, or jump to a page..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigate">
          <CommandItem onSelect={() => go("/dashboard")}>
            <LayoutDashboard className="h-4 w-4" /> Dashboard
          </CommandItem>
          <CommandItem onSelect={() => go("/chat")}>
            <Sparkles className="h-4 w-4" /> AI Assistant
          </CommandItem>
          <CommandItem onSelect={() => go("/finance")}>
            <Wallet className="h-4 w-4" /> Finance
          </CommandItem>
          <CommandItem onSelect={() => go("/health")}>
            <HeartPulse className="h-4 w-4" /> Health
          </CommandItem>
          <CommandItem onSelect={() => go("/calendar")}>
            <CalendarDays className="h-4 w-4" /> Calendar
          </CommandItem>
          <CommandItem onSelect={() => go("/tasks")}>
            <CheckSquare className="h-4 w-4" /> Tasks
          </CommandItem>
          <CommandItem onSelect={() => go("/documents")}>
            <FolderClosed className="h-4 w-4" /> Documents
          </CommandItem>
          <CommandItem onSelect={() => go("/vault")}>
            <ShieldCheck className="h-4 w-4" /> Vault
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading="Quick actions">
          <CommandItem onSelect={() => go("/tasks")}>
            <Plus className="h-4 w-4" /> New task
          </CommandItem>
          <CommandItem onSelect={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            Toggle theme
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
