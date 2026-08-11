import { Plus, MapPin } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { trips } from "@/data/dummy";

const statusVariant = { Upcoming: "accent", Planning: "warning", Past: "outline" } as const;

export default function TravelPage() {
  return (
    <PageShell title="Travel">
      <div className="mx-auto max-w-5xl space-y-6 animate-fade-up">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Trips</h2>
            <p className="text-[13px] text-muted">{trips.length} trips tracked</p>
          </div>
          <Button variant="accent" size="sm">
            <Plus className="h-4 w-4" /> Plan a trip
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {trips.map((t) => (
            <Card key={t.id} className="overflow-hidden">
              <div className="mesh-glow h-28 w-full" />
              <div className="p-5">
                <p className="flex items-center gap-1.5 text-[15px] font-medium">
                  <MapPin className="h-4 w-4 text-accent" /> {t.destination}
                </p>
                <p className="mt-1 text-[12px] text-muted">{t.dates}</p>
                <Badge variant={statusVariant[t.status as keyof typeof statusVariant]} className="mt-3">
                  {t.status}
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
