import { Sparkles, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { aiSuggestions } from "@/data/dummy";

export function AiSuggestions() {
  return (
    <Card className="relative overflow-hidden">
      <div className="mesh-glow pointer-events-none absolute inset-0 opacity-60" />
      <CardHeader className="relative">
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-accent" /> Aegis suggests
        </CardTitle>
        <CardDescription>Noticed while reviewing your week</CardDescription>
      </CardHeader>
      <CardContent className="relative space-y-2 pt-0">
        {aiSuggestions.map((s) => (
          <button
            key={s.id}
            className="group flex w-full items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-2/50 px-4 py-3 text-left text-[13px] transition-colors hover:bg-surface-2"
          >
            <span className="text-foreground/90">{s.text}</span>
            <span className="flex shrink-0 items-center gap-1 text-[12px] font-medium text-accent">
              {s.action}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </button>
        ))}
      </CardContent>
    </Card>
  );
}
