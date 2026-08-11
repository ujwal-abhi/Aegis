import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { timeline } from "@/data/dummy";
import { cn } from "@/lib/utils";

const dot: Record<string, string> = {
  health: "bg-apricot",
  finance: "bg-accent",
  ai: "bg-purple-300",
  task: "bg-neutral-400",
};

export function TimelineWidget() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Today&apos;s timeline</CardTitle>
        <CardDescription>Everything Aegis has tracked</CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="relative space-y-5 pl-5">
          <div className="absolute left-[7px] top-1 bottom-1 w-px bg-border-subtle" />
          {timeline.map((t) => (
            <div key={t.id} className="relative">
              <span className={cn("absolute -left-5 top-1 h-2.5 w-2.5 rounded-full ring-4 ring-surface", dot[t.kind])} />
              <p className="text-[12px] text-muted">{t.time}</p>
              <p className="text-[13px] font-medium">{t.label}</p>
              <p className="text-[12px] text-muted">{t.meta}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
