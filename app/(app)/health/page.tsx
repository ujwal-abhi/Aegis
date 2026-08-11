"use client";

import { Pill, Stethoscope, CalendarClock } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LazyHealthCharts } from "@/components/health/lazy-health-charts";
import { vitals, appointments, medications, medicalRecords } from "@/data/dummy";

export default function HealthPage() {
  return (
    <PageShell title="Health">
      <div className="mx-auto max-w-7xl space-y-6 animate-fade-up">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-6">
          {vitals.map((v) => (
            <Card key={v.label} className="p-4">
              <p className="text-[12px] text-muted">{v.label}</p>
              <p className="mt-1.5 text-lg font-semibold tracking-tight">
                {v.value}
                <span className="ml-1 text-[12px] font-normal text-muted">{v.unit}</span>
              </p>
            </Card>
          ))}
        </div>

        <LazyHealthCharts />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarClock className="h-4 w-4 text-accent" /> Appointments
              </CardTitle>
              <CardDescription>Upcoming</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {appointments.map((a) => (
                <div key={a.id} className="rounded-xl border border-border-subtle p-3.5">
                  <p className="text-[13px] font-medium">{a.title}</p>
                  <p className="text-[12px] text-muted">{a.doctor}</p>
                  <p className="mt-1 text-[12px] text-muted">
                    {a.date} · {a.time} · {a.location}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Pill className="h-4 w-4 text-accent" /> Medications
              </CardTitle>
              <CardDescription>Active prescriptions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {medications.map((m) => (
                <div key={m.id} className="flex items-center justify-between rounded-xl border border-border-subtle p-3.5">
                  <div>
                    <p className="text-[13px] font-medium">{m.name} · {m.dosage}</p>
                    <p className="text-[12px] text-muted">{m.schedule}</p>
                  </div>
                  <Badge variant={m.refillIn <= 7 ? "warning" : "outline"}>Refill in {m.refillIn}d</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Stethoscope className="h-4 w-4 text-accent" /> Medical records
              </CardTitle>
              <CardDescription>Lab results & imaging</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {medicalRecords.map((r) => (
                <div key={r.id} className="flex items-center justify-between rounded-xl border border-border-subtle p-3.5">
                  <div>
                    <p className="text-[13px] font-medium">{r.title}</p>
                    <p className="text-[12px] text-muted">{r.provider} · {r.date}</p>
                  </div>
                  <Badge variant="outline">{r.kind}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}
