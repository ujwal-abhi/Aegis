import { Video, Phone, MapPin } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { upcomingMeetings } from "@/data/dummy";

const icons = { video: Video, call: Phone, "in-person": MapPin };

export function UpcomingMeetings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Today&apos;s schedule</CardTitle>
        <CardDescription>3 events</CardDescription>
      </CardHeader>
      <CardContent className="space-y-1 pt-0">
        {upcomingMeetings.map((m) => {
          const Icon = icons[m.type as keyof typeof icons];
          return (
            <div key={m.id} className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-surface-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-2 text-muted">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium">{m.title}</p>
                <p className="text-[12px] text-muted">{m.time}</p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
