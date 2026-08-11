"use client";

import { Plus, Search } from "lucide-react";
import { conversations } from "@/data/dummy";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function ChatSidebar({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <aside className="hidden w-72 shrink-0 flex-col border-r border-border-subtle bg-surface/40 lg:flex">
      <div className="p-4">
        <Button variant="accent" className="w-full justify-start">
          <Plus className="h-4 w-4" /> New conversation
        </Button>
      </div>
      <div className="px-4 pb-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
          <Input placeholder="Search conversations" className="pl-8" />
        </div>
      </div>
      <div className="flex-1 space-y-1 overflow-y-auto px-2 pb-4">
        {conversations.map((c) => (
          <button
            key={c.id}
            onClick={() => onSelect(c.id)}
            className={cn(
              "w-full rounded-xl px-3 py-2.5 text-left transition-colors",
              activeId === c.id ? "bg-surface-2" : "hover:bg-surface-2/60"
            )}
          >
            <p className="truncate text-[13px] font-medium">{c.title}</p>
            <p className="truncate text-[12px] text-muted">{c.preview}</p>
            <p className="mt-0.5 text-[11px] text-muted/70">{c.updated}</p>
          </button>
        ))}
      </div>
    </aside>
  );
}
