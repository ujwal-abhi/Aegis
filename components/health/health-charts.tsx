"use client";

import { LineChart, Line, BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, CartesianGrid } from "recharts";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { sleepSeries, heartRateSeries } from "@/data/dummy";

export default function HealthCharts() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Sleep</CardTitle>
          <CardDescription>Hours per night, this week</CardDescription>
        </CardHeader>
        <CardContent className="h-56 pt-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={sleepSeries}>
              <CartesianGrid vertical={false} stroke="var(--border-subtle)" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 12 }} />
              <Tooltip
                contentStyle={{ background: "var(--surface)", border: "1px solid var(--border-subtle)", borderRadius: 12, fontSize: 12 }}
                formatter={((v: any) => [`${v}h`, "Sleep"]) as any}
              />
              <Bar dataKey="hours" fill="var(--apricot)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Heart rate</CardTitle>
          <CardDescription>Today</CardDescription>
        </CardHeader>
        <CardContent className="h-56 pt-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={heartRateSeries}>
              <CartesianGrid vertical={false} stroke="var(--border-subtle)" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 12 }} />
              <Tooltip
                contentStyle={{ background: "var(--surface)", border: "1px solid var(--border-subtle)", borderRadius: 12, fontSize: 12 }}
                formatter={((v: any) => [`${v} bpm`, "Heart rate"]) as any}
              />
              <Line type="monotone" dataKey="bpm" stroke="var(--accent)" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
