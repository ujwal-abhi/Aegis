"use client";

import { useState } from "react";
import { Eye, EyeOff, ShieldCheck, Plus, Search } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { vaultItems } from "@/data/dummy";

const strengthVariant = { strong: "success", medium: "warning", weak: "danger" } as const;

export default function VaultPage() {
  const [revealed, setRevealed] = useState<string | null>(null);

  return (
    <PageShell title="Vault">
      <div className="mx-auto max-w-3xl space-y-6 animate-fade-up">
        <Card className="flex items-center gap-4 p-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[14px] font-medium">Your vault is encrypted end-to-end</p>
            <p className="text-[12px] text-muted">{vaultItems.length} saved logins · 1 weak password flagged</p>
          </div>
        </Card>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
            <Input placeholder="Search vault" className="pl-8" />
          </div>
          <Button variant="accent" size="sm">
            <Plus className="h-4 w-4" /> Add item
          </Button>
        </div>

        <div className="space-y-2">
          {vaultItems.map((v) => (
            <Card key={v.id} className="flex items-center gap-4 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-[13px] font-semibold">
                {v.name[0]}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium">{v.name}</p>
                <p className="truncate text-[12px] text-muted">{v.username}</p>
              </div>
              <span className="hidden font-mono text-[12px] text-muted sm:block">
                {revealed === v.id ? "••correct-horse-battery••" : "••••••••••••"}
              </span>
              <button onClick={() => setRevealed(revealed === v.id ? null : v.id)} className="p-1 text-muted hover:text-foreground">
                {revealed === v.id ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
              <Badge variant={strengthVariant[v.strength]}>{v.strength}</Badge>
            </Card>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
