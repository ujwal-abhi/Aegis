"use client";

import dynamic from "next/dynamic";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const ChartImpl = dynamic(() => import("./health-charts"), {
  ssr: false,
  loading: () => (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Card>
        <CardContent className="h-56 p-5">
          <Skeleton className="h-full w-full" />
        </CardContent>
      </Card>
      <Card>
        <CardContent className="h-56 p-5">
          <Skeleton className="h-full w-full" />
        </CardContent>
      </Card>
    </div>
  ),
});

export function LazyHealthCharts() {
  return <ChartImpl />;
}
