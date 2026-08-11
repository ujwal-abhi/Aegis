"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { tasksToday } from "@/data/dummy";

const priorityVariant = { high: "danger", medium: "warning", low: "outline" } as const;
const projects = ["Work", "Travel", "Health", "Home", "Personal"];

export default function TasksPage() {
  const [tasks, setTasks] = useState(tasksToday);

  return (
    <PageShell title="Tasks">
      <div className="mx-auto max-w-6xl space-y-6 animate-fade-up">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              {tasks.filter((t) => t.done).length} of {tasks.length} done today
            </h2>
            <p className="text-[13px] text-muted">Grouped by project, dummy data for now.</p>
          </div>
          <Button variant="accent" size="sm">
            <Plus className="h-4 w-4" /> New task
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => {
            const items = tasks.filter((t) => t.project === project);
            if (items.length === 0) return null;
            return (
              <Card key={project}>
                <CardHeader>
                  <CardTitle>{project}</CardTitle>
                  <CardDescription>{items.length} tasks</CardDescription>
                </CardHeader>
                <CardContent className="space-y-1 pt-0">
                  {items.map((t) => (
                    <label
                      key={t.id}
                      className="flex cursor-pointer items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-surface-2"
                    >
                      <input
                        type="checkbox"
                        checked={t.done}
                        onChange={() =>
                          setTasks((prev) => prev.map((p) => (p.id === t.id ? { ...p, done: !p.done } : p)))
                        }
                        className="h-4 w-4 shrink-0 rounded-md border-border-subtle accent-[var(--accent)]"
                      />
                      <span className={cn("min-w-0 flex-1 truncate text-[13px]", t.done && "text-muted line-through")}>
                        {t.title}
                      </span>
                      <Badge variant={priorityVariant[t.priority]} className="shrink-0">
                        {t.priority}
                      </Badge>
                    </label>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
