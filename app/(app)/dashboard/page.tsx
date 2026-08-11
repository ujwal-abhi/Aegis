import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LifeRings } from "@/components/dashboard/life-rings";
import { StatCards } from "@/components/dashboard/stat-cards";
import { NetWorthChart } from "@/components/dashboard/lazy-net-worth-chart";
import { AiSuggestions } from "@/components/dashboard/ai-suggestions";
import { UpcomingMeetings } from "@/components/dashboard/upcoming-meetings";
import { TasksWidget } from "@/components/dashboard/tasks-widget";
import { GoalsWidget } from "@/components/dashboard/goals-widget";
import { RecentDocuments } from "@/components/dashboard/recent-documents";
import { TimelineWidget } from "@/components/dashboard/timeline-widget";
import { user } from "@/data/dummy";

export default function DashboardPage() {
  const firstName = user.name.split(" ")[0];

  return (
    <PageShell title="Dashboard">
      <div className="mx-auto max-w-7xl space-y-6 animate-fade-up">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-balance">Good morning, {firstName}.</h2>
          <p className="mt-1 text-[14px] text-muted">Here&apos;s everything Aegis has been keeping across your life.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Life score</CardTitle>
              <CardDescription>Health, finance & focus, blended</CardDescription>
            </CardHeader>
            <div className="px-6 pb-6">
              <LifeRings />
            </div>
          </Card>
          <div className="lg:col-span-2">
            <StatCards />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <NetWorthChart />
          </div>
          <AiSuggestions />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <UpcomingMeetings />
          <TasksWidget />
          <GoalsWidget />
          <RecentDocuments />
        </div>

        <TimelineWidget />
      </div>
    </PageShell>
  );
}
