import { Plus, Target } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { goals } from "@/data/dummy";

export default function GoalsPage() {
  return (
    <PageShell title="Goals">
      <div className="mx-auto max-w-5xl space-y-6 animate-fade-up">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Your goals</h2>
            <p className="text-[13px] text-muted">{goals.length} active, tracked automatically from tasks & habits</p>
          </div>
          <Button variant="accent" size="sm">
            <Plus className="h-4 w-4" /> New goal
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {goals.map((g) => (
            <Card key={g.id}>
              <CardHeader>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Target className="h-4 w-4" />
                </div>
                <CardTitle className="mt-2">{g.title}</CardTitle>
                <CardDescription>Due {g.due}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="mb-1.5 flex items-center justify-between text-[13px]">
                  <span className="font-medium">{g.progress}%</span>
                </div>
                <Progress value={g.progress} />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
