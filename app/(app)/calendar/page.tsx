"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { calendarEvents } from "@/data/dummy";

const MONTH = "July 2026";
const DAYS_IN_MONTH = 31;
const START_WEEKDAY = 3; // July 1, 2026 is a Wednesday (index 3, Sun=0)

function eventsFor(day: number) {
  const dateStr = `2026-07-${String(day).padStart(2, "0")}`;
  return calendarEvents.filter((e) => e.date === dateStr);
}

export default function CalendarPage() {
  const [selected, setSelected] = useState(25);
  const cells = useMemo(() => {
    const arr: (number | null)[] = Array(START_WEEKDAY).fill(null);
    for (let d = 1; d <= DAYS_IN_MONTH; d++) arr.push(d);
    return arr;
  }, []);

  const selectedEvents = eventsFor(selected);

  return (
    <PageShell title="Calendar">
      <div className="mx-auto max-w-7xl space-y-4 animate-fade-up">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Previous month">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <h2 className="w-40 text-center text-lg font-semibold tracking-tight">{MONTH}</h2>
            <Button variant="ghost" size="icon" aria-label="Next month">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Tabs defaultValue="month">
              <TabsList>
                <TabsTrigger value="month">Month</TabsTrigger>
                <TabsTrigger value="week">Week</TabsTrigger>
                <TabsTrigger value="day">Day</TabsTrigger>
              </TabsList>
            </Tabs>
            <Button variant="accent" size="sm">
              <Plus className="h-4 w-4" /> New event
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_320px]">
          <Card className="p-4">
            <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-muted">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                <div key={d} className="py-2">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {cells.map((day, i) => {
                if (day === null) return <div key={i} className="aspect-square" />;
                const evs = eventsFor(day);
                const isSelected = day === selected;
                return (
                  <button
                    key={i}
                    onClick={() => setSelected(day)}
                    className={cn(
                      "flex aspect-square flex-col items-start gap-0.5 rounded-xl border border-transparent p-1.5 text-left transition-colors hover:border-border-subtle hover:bg-surface-2/60",
                      isSelected && "border-accent bg-accent/5"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full text-[11px]",
                        isSelected && "bg-accent text-white"
                      )}
                    >
                      {day}
                    </span>
                    <div className="flex flex-1 flex-col gap-0.5 overflow-hidden">
                      {evs.slice(0, 2).map((e) => (
                        <span
                          key={e.id}
                          className="w-full truncate rounded px-1 text-[9px] text-white"
                          style={{ background: e.color }}
                        >
                          {e.title}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>July {selected}</CardTitle>
              <CardDescription>{selectedEvents.length} events</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {selectedEvents.length === 0 && (
                <p className="rounded-xl border border-dashed border-border-subtle p-6 text-center text-[13px] text-muted">
                  Nothing scheduled. Enjoy the quiet.
                </p>
              )}
              {selectedEvents.map((e) => (
                <div key={e.id} className="flex gap-3 rounded-xl border border-border-subtle p-3.5">
                  <div className="w-1 shrink-0 rounded-full" style={{ background: e.color }} />
                  <div>
                    <p className="text-[13px] font-medium">{e.title}</p>
                    <p className="text-[12px] text-muted">{e.start} – {e.end}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}
