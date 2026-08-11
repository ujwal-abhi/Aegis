"use client";

import { useState } from "react";
import { FileText, Image as ImageIcon, FileSpreadsheet, File, Search, Grid3x3, List, Upload } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { documents, folders } from "@/data/dummy";

const kindIcon = { pdf: FileText, doc: File, image: ImageIcon, sheet: FileSpreadsheet };

export default function DocumentsPage() {
  const [folder, setFolder] = useState("All Files");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = folder === "All Files" ? documents : documents.filter((d) => d.folder === folder);

  return (
    <PageShell title="Documents">
      <div className="mx-auto flex max-w-7xl gap-6 animate-fade-up">
        <aside className="hidden w-48 shrink-0 space-y-1 md:block">
          {folders.map((f) => (
            <button
              key={f}
              onClick={() => setFolder(f)}
              className={cn(
                "w-full rounded-xl px-3 py-2 text-left text-[13px] font-medium transition-colors",
                folder === f ? "bg-surface-2 text-foreground" : "text-muted hover:bg-surface-2/60"
              )}
            >
              {f}
            </button>
          ))}
        </aside>

        <div className="min-w-0 flex-1 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              <Input placeholder="Search documents" className="pl-8" />
            </div>
            <div className="flex items-center rounded-full bg-surface-2 p-1">
              <button onClick={() => setView("grid")} className={cn("rounded-full p-1.5", view === "grid" && "bg-surface shadow-sm")}>
                <Grid3x3 className="h-4 w-4" />
              </button>
              <button onClick={() => setView("list")} className={cn("rounded-full p-1.5", view === "list" && "bg-surface shadow-sm")}>
                <List className="h-4 w-4" />
              </button>
            </div>
            <Button variant="accent" size="sm">
              <Upload className="h-4 w-4" /> Upload
            </Button>
          </div>

          {view === "grid" ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {filtered.map((d) => {
                const Icon = kindIcon[d.kind as keyof typeof kindIcon];
                return (
                  <div key={d.id} className="group cursor-pointer rounded-2xl border border-border-subtle bg-surface p-4 transition-colors hover:bg-surface-2/50">
                    <div className="flex h-20 items-center justify-center rounded-xl bg-surface-2 text-muted">
                      <Icon className="h-7 w-7" />
                    </div>
                    <p className="mt-3 truncate text-[12px] font-medium">{d.name}</p>
                    <p className="text-[11px] text-muted">{d.size} · {d.updated}</p>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-border-subtle">
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr className="border-b border-border-subtle bg-surface-2/40 text-muted">
                    <th className="px-5 py-3 font-medium">Name</th>
                    <th className="px-5 py-3 font-medium">Folder</th>
                    <th className="px-5 py-3 font-medium">Size</th>
                    <th className="px-5 py-3 font-medium">Updated</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((d) => {
                    const Icon = kindIcon[d.kind as keyof typeof kindIcon];
                    return (
                      <tr key={d.id} className="border-b border-border-subtle last:border-0 hover:bg-surface-2/40">
                        <td className="flex items-center gap-2.5 px-5 py-3 font-medium">
                          <Icon className="h-4 w-4 text-muted" /> {d.name}
                        </td>
                        <td className="px-5 py-3 text-muted">{d.folder}</td>
                        <td className="px-5 py-3 text-muted">{d.size}</td>
                        <td className="px-5 py-3 text-muted">{d.updated}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}
