"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  CartesianGrid,
} from "recharts";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { spendingByCategory, cashflowSeries } from "@/data/dummy";

export default function FinanceCharts() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Cashflow</CardTitle>
          <CardDescription>Income vs expenses, last 6 months</CardDescription>
        </CardHeader>
        <CardContent className="h-64 pt-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cashflowSeries} barGap={4}>
              <CartesianGrid vertical={false} stroke="var(--border-subtle)" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 12 }} />
              <Tooltip
                contentStyle={{ background: "var(--surface)", border: "1px solid var(--border-subtle)", borderRadius: 12, fontSize: 12 }}
                formatter={((value: any, name: any) => [formatCurrency(Number(value)), name === "income" ? "Income" : "Expenses"]) as any}
              />
              <Bar dataKey="income" fill="var(--accent)" radius={[6, 6, 0, 0]} />
              <Bar dataKey="expenses" fill="var(--apricot)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Spending by category</CardTitle>
          <CardDescription>This month</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={spendingByCategory} dataKey="value" nameKey="name" innerRadius={45} outerRadius={70} paddingAngle={3}>
                  {spendingByCategory.map((c) => (
                    <Cell key={c.name} fill={c.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "var(--surface)", border: "1px solid var(--border-subtle)", borderRadius: 12, fontSize: 12 }}
                  formatter={((value: any) => formatCurrency(Number(value))) as any}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-1.5">
            {spendingByCategory.map((c) => (
              <div key={c.name} className="flex items-center justify-between text-[12px]">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                  {c.name}
                </span>
                <span className="text-muted">{formatCurrency(c.value)}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
