"use client";

import { ArrowUpRight, ArrowDownRight, CreditCard, Landmark, TrendingUp, Wallet } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { LazyFinanceCharts } from "@/components/finance/lazy-finance-charts";
import { formatCurrency } from "@/lib/utils";
import {
  financeSummary,
  accounts,
  transactions,
  budgets,
  investments,
} from "@/data/dummy";

const accountIcon = { Checking: Landmark, Savings: Wallet, Investment: TrendingUp, "Credit Card": CreditCard };

export default function FinancePage() {
  return (
    <PageShell title="Finance">
      <div className="mx-auto max-w-7xl space-y-6 animate-fade-up">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Card className="p-5">
            <p className="text-[13px] text-muted">Net worth</p>
            <p className="mt-2 text-xl font-semibold tracking-tight">{formatCurrency(financeSummary.netWorth)}</p>
            <p className="mt-1 flex items-center gap-0.5 text-[12px] font-medium text-emerald-600 dark:text-emerald-400">
              <ArrowUpRight className="h-3.5 w-3.5" /> +4.2% this month
            </p>
          </Card>
          <Card className="p-5">
            <p className="text-[13px] text-muted">Income (Jul)</p>
            <p className="mt-2 text-xl font-semibold tracking-tight">{formatCurrency(financeSummary.income)}</p>
            <p className="mt-1 text-[12px] text-muted">from 1 source</p>
          </Card>
          <Card className="p-5">
            <p className="text-[13px] text-muted">Expenses (Jul)</p>
            <p className="mt-2 text-xl font-semibold tracking-tight">{formatCurrency(financeSummary.expenses)}</p>
            <p className="mt-1 flex items-center gap-0.5 text-[12px] font-medium text-emerald-600 dark:text-emerald-400">
              <ArrowDownRight className="h-3.5 w-3.5" /> -4% vs avg
            </p>
          </Card>
          <Card className="p-5">
            <p className="text-[13px] text-muted">Savings rate</p>
            <p className="mt-2 text-xl font-semibold tracking-tight">{Math.round(financeSummary.savingsRate * 100)}%</p>
            <p className="mt-1 text-[12px] text-muted">of monthly income</p>
          </Card>
        </div>

        <LazyFinanceCharts />

        <Tabs defaultValue="accounts">
          <TabsList>
            <TabsTrigger value="accounts">Accounts</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="budget">Budget</TabsTrigger>
            <TabsTrigger value="investments">Investments</TabsTrigger>
          </TabsList>

          <TabsContent value="accounts">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {accounts.map((a) => {
                const Icon = accountIcon[a.type as keyof typeof accountIcon];
                return (
                  <Card key={a.id} className="flex items-center gap-4 p-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-muted">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] font-medium">{a.name}</p>
                      <p className="text-[12px] text-muted">{a.institution} · {a.type}</p>
                    </div>
                    <p className={`text-[15px] font-semibold ${a.balance < 0 ? "text-red-500" : ""}`}>
                      {formatCurrency(a.balance)}
                    </p>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="transactions">
            <Card>
              <CardContent className="p-0">
                <table className="w-full text-left text-[13px]">
                  <thead>
                    <tr className="border-b border-border-subtle text-muted">
                      <th className="px-6 py-3 font-medium">Merchant</th>
                      <th className="px-6 py-3 font-medium">Category</th>
                      <th className="px-6 py-3 font-medium">Date</th>
                      <th className="px-6 py-3 text-right font-medium">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((t) => (
                      <tr key={t.id} className="border-b border-border-subtle last:border-0 hover:bg-surface-2/50">
                        <td className="px-6 py-3.5 font-medium">{t.merchant}</td>
                        <td className="px-6 py-3.5">
                          <Badge variant="outline">{t.category}</Badge>
                        </td>
                        <td className="px-6 py-3.5 text-muted">{t.date}</td>
                        <td className={`px-6 py-3.5 text-right font-medium ${t.amount > 0 ? "text-emerald-600 dark:text-emerald-400" : ""}`}>
                          {t.amount > 0 ? "+" : ""}
                          {formatCurrency(t.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="budget">
            <Card>
              <CardHeader>
                <CardTitle>Monthly budget</CardTitle>
                <CardDescription>5 categories tracked</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5 pt-0">
                {budgets.map((b) => {
                  const pct = Math.round((b.spent / b.limit) * 100);
                  return (
                    <div key={b.category}>
                      <div className="mb-1.5 flex items-center justify-between text-[13px]">
                        <span className="font-medium">{b.category}</span>
                        <span className="text-muted">
                          {formatCurrency(b.spent)} / {formatCurrency(b.limit)}
                        </span>
                      </div>
                      <Progress value={Math.min(pct, 100)} indicatorClassName={pct > 95 ? "bg-red-500" : undefined} />
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="investments">
            <Card>
              <CardContent className="space-y-1 p-4">
                {investments.map((i) => (
                  <div key={i.id} className="flex items-center gap-4 rounded-xl px-2 py-3 hover:bg-surface-2/50">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-medium">{i.name}</p>
                      <p className="text-[12px] text-muted">{i.allocation}% of portfolio</p>
                    </div>
                    <p className="text-[13px] font-medium">{formatCurrency(i.value)}</p>
                    <p className={`w-14 text-right text-[12px] font-medium ${i.change.startsWith("-") ? "text-red-500" : "text-emerald-600 dark:text-emerald-400"}`}>
                      {i.change}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </PageShell>
  );
}
