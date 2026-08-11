import Link from "next/link";
import { ArrowRight, Sparkles, Wallet, HeartPulse, ShieldCheck, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const pillars = [
  { icon: Sparkles, title: "One assistant, your whole life", body: "Aegis remembers context across money, health, and time so you never repeat yourself." },
  { icon: Wallet, title: "Money, seen clearly", body: "Net worth, cashflow, and budgets in a single, calm view." },
  { icon: HeartPulse, title: "Health, in the loop", body: "Vitals, appointments, and medication tracked alongside everything else." },
  { icon: ShieldCheck, title: "Private by design", body: "Your data lives in one vault, encrypted, and never sold." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white">
            <BookOpen className="h-4 w-4" />
          </div>
          <span className="text-[15px] font-semibold tracking-tight">Aegis</span>
        </div>
        <nav className="hidden items-center gap-8 text-sm text-muted md:flex">
          <span>Product</span>
          <span>Security</span>
          <span>Pricing</span>
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm">Sign in</Button>
          <Button asChild variant="accent" size="sm">
            <Link href="/dashboard">Open Aegis</Link>
          </Button>
        </div>
      </header>

      <section className="relative mx-auto max-w-5xl px-6 pb-24 pt-16 text-center md:pt-24">
        <div className="mesh-glow pointer-events-none absolute inset-x-0 -top-20 h-[520px] opacity-70" />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface-2/60 px-3.5 py-1 text-[12px] text-muted">
            <Sparkles className="h-3.5 w-3.5 text-accent" /> Your private AI operating system
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-6xl">
            The one place your life actually adds up.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[15px] text-muted md:text-base">
            Aegis brings your money, health, calendar, and memory into a single, quiet
            assistant — so nothing gets lost between apps again.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Button asChild variant="accent" size="lg">
              <Link href="/dashboard">
                Enter your dashboard <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/chat">Try the assistant</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-28">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <div key={p.title} className="rounded-2xl border border-border-subtle bg-surface p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="text-[15px] font-medium">{p.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border-subtle px-6 py-8 text-center text-[12px] text-muted">
        Aegis — a private life operating system. Demo interface, no data leaves your browser.
      </footer>
    </div>
  );
}
