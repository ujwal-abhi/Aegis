import { Plus, Smile, Meh, Frown } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { journalEntries } from "@/data/dummy";

const moodIcon = { content: Smile, anxious: Frown, calm: Meh };
const moodColor = { content: "text-emerald-500", anxious: "text-red-500", calm: "text-apricot" };

export default function JournalPage() {
  return (
    <PageShell title="Journal">
      <div className="mx-auto max-w-3xl space-y-6 animate-fade-up">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Your journal</h2>
            <p className="text-[13px] text-muted">{journalEntries.length} entries this month</p>
          </div>
          <Button variant="accent" size="sm">
            <Plus className="h-4 w-4" /> New entry
          </Button>
        </div>

        <div className="space-y-4">
          {journalEntries.map((e) => {
            const Icon = moodIcon[e.mood as keyof typeof moodIcon];
            return (
              <Card key={e.id} className="p-5 transition-colors hover:bg-surface-2/40">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[15px] font-medium">{e.title}</p>
                    <p className="text-[12px] text-muted">{e.date}</p>
                  </div>
                  <Icon className={`h-5 w-5 shrink-0 ${moodColor[e.mood as keyof typeof moodColor]}`} />
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">{e.excerpt}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
