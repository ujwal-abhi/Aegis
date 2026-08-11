"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { tasksToday } from "@/data/dummy";

const priorityVariant = { high: "danger", medium: "warning", low: "outline" } as const;

export function TasksWidget() {
  const [tasks, setTasks] = useState(tasksToday);
  const done = tasks.filter((t) => t.done).length;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Today&apos;s tasks</CardTitle>
        <CardDescription>{done} of {tasks.length} complete</CardDescription>
      </CardHeader>
      <CardContent className="space-y-1 pt-0">
        {tasks.map((t) => (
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
}
