"use client";

import dynamic from "next/dynamic";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const ChartImpl = dynamic(() => import("./net-worth-chart"), {
  ssr: false,
  loading: () => (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>Net worth</CardTitle>
          <CardDescription>Last 6 months</CardDescription>
        </div>
        <Skeleton className="h-7 w-28" />
      </CardHeader>
      <CardContent className="h-56 pt-0">
        <Skeleton className="h-full w-full" />
      </CardContent>
    </Card>
  ),
});

export function NetWorthChart() {
  return <ChartImpl />;
}
