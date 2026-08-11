import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { stats } from "@/data/dummy";
import { cn } from "@/lib/utils";

const trendIcon = { up: ArrowUpRight, down: ArrowDownRight, flat: Minus };

export function StatCards() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((s) => {
        const Icon = trendIcon[s.trend];
        return (
          <Card key={s.label} className="p-5 transition-transform hover:-translate-y-0.5">
            <p className="text-[13px] text-muted">{s.label}</p>
            <div className="mt-2 flex items-end justify-between">
              <span className="text-xl font-semibold tracking-tight">{s.value}</span>
              <span
                className={cn(
                  "flex items-center gap-0.5 text-[12px] font-medium",
                  s.trend === "up" ? "text-emerald-600 dark:text-emerald-400" : s.trend === "down" ? "text-red-500" : "text-muted"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {s.delta}
              </span>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
