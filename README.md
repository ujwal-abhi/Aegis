# Aegis — AI Personal Operating System (Frontend)

A premium, frontend-only demo of an all-in-one personal life OS: AI assistant, finance,
health, calendar, tasks, journal, documents, password vault, goals, travel, and contacts —
in one calm, Apple-grade interface.

**This is frontend only.** There is no backend, no auth, no database. Every screen is
powered by realistic dummy data in `data/dummy.ts` so nothing is ever blank.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (CSS-first theme, see `app/globals.css`)
- Radix UI primitives, hand-built into a shadcn-style component library (`components/ui`)
- Framer Motion for micro-interactions
- Recharts for all charts, lazy-loaded via `next/dynamic` on chart-heavy pages
- Zustand for lightweight UI state (sidebar, command palette)
- Geist Sans / Geist Mono
- Storybook (`@storybook/nextjs-vite`) documenting the component library
- GitHub Actions CI (lint, typecheck, build, Storybook build)

## Design system

Colors, defined as CSS variables in `app/globals.css` and mapped into Tailwind via `@theme`:

| Token | Hex |
|---|---|
| Ink (black) | `#000000` |
| Paper (white) | `#FFFFFF` |
| Parchment | `#F1E9D2` |
| Apricot | `#F9C596` |
| Accent (purple) | `#770077` |

Dark mode is the default aesthetic (near-black surfaces, purple/apricot glow accents);
light mode swaps in the parchment warmth. Toggle via the sun/moon icon in the top bar,
`⌘K` → "Toggle theme", or Settings → Appearance.

The signature visual is the **Life Rings** widget on the dashboard — an Apple Watch-style
activity ring reimagined to blend health, finance, and focus into one "life score", tying
together the product's core idea of unifying every part of your life in one place.

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`. The marketing page lives at `/`, the app itself starts at
`/dashboard`.

```bash
npm run build   # production build, statically prerenders every route
npm run start   # serve the production build
```

### Storybook

The component library (`components/ui` + a couple of feature widgets) is documented in
Storybook, with a dark/light theme toolbar switcher matching the app itself:

```bash
npm run storybook         # dev server at http://localhost:6006
npm run build-storybook   # static build, output to storybook-static/
```

### Continuous integration

`.github/workflows/ci.yml` runs on every push/PR to `main`:
- lint (`next lint`)
- typecheck (`tsc --noEmit`)
- production build (`next build`)
- Storybook build

### Lazy loading

Recharts is the heaviest dependency in the app, so the chart-bearing sections of
Dashboard, Finance, and Health are split into their own client components and loaded via
`next/dynamic(..., { ssr: false })` with skeleton fallbacks (`components/ui/skeleton.tsx`),
instead of being bundled into each page's initial JS. The command palette (`cmdk`) is
lazy-loaded the same way since it's off-screen until `⌘K` is pressed. Net effect: initial
JS on `/dashboard`, `/finance`, and `/health` dropped from ~120–128 kB to ~2–5 kB each
(see `First Load JS` in the `next build` output), with charts streaming in behind a
skeleton once mounted client-side.

## Folder structure

```
.github/workflows/
  ci.yml                      # Lint, typecheck, build, Storybook build
.storybook/
  main.ts                     # Storybook config, points at components/**/*.stories.tsx
  preview.tsx                 # Theme decorator (dark/light toolbar switcher)
app/
  page.tsx                   # Landing page
  layout.tsx                 # Root layout (fonts, theme provider)
  globals.css                # Design tokens + Tailwind v4 theme
  (app)/                      # Route group: everything behind the sidebar
    layout.tsx                # Sidebar + topbar + lazy command palette shell
    dashboard/page.tsx
    chat/page.tsx
    finance/page.tsx
    health/page.tsx
    calendar/page.tsx
    tasks/page.tsx
    journal/page.tsx
    documents/page.tsx
    vault/page.tsx
    goals/page.tsx
    travel/page.tsx
    contacts/page.tsx
    settings/page.tsx
components/
  Introduction.mdx            # Storybook landing page
  ui/                         # Design system primitives (button, card, dialog, ...)
                               #   + *.stories.tsx alongside each primitive
  layout/                     # Sidebar, topbar, mobile nav, page shell
                               #   + command-palette.tsx / lazy-command-palette.tsx
  dashboard/                  # Dashboard widgets (life rings + its story, stat cards, ...)
                               #   + net-worth-chart.tsx / lazy-net-worth-chart.tsx
  finance/                    # finance-charts.tsx / lazy-finance-charts.tsx
  health/                     # health-charts.tsx / lazy-health-charts.tsx
  chat/                       # Chat sidebar, bubble, composer, typing indicator
data/
  dummy.ts                    # Single source of truth for all dummy data
store/
  ui-store.ts                 # Zustand store: sidebar collapse, command palette open state
lib/
  utils.ts                    # cn(), formatCurrency(), formatDate()
```

## What's implemented vs. what's next

Fully built with real interactions: Landing, Dashboard, AI Assistant (chat with simulated
streaming), Finance (accounts/transactions/budget/investments tabs + charts), Health
(vitals/sleep/heart-rate/appointments/medications/records), Calendar (month grid + agenda),
Tasks, Journal, Documents (grid/list explorer), Vault, Goals, Travel, Contacts, Settings
(profile/appearance/notifications/AI/security/devices tabs).

Not yet built as dedicated pages (data already exists in `data/dummy.ts` if you want to
extend them): Subscriptions, Properties, Vehicles, standalone Notifications/Search pages,
a dedicated 404/Maintenance/empty-state gallery. These are natural next additions using
the same `PageShell` + `components/ui` primitives.

## Notes

- The `shadcn` CLI needed network access to `ui.shadcn.com`, which wasn't available in the
  build environment, so the primitives in `components/ui` were hand-written in the same
  pattern shadcn generates (Radix + `class-variance-authority` + `cn()`) — fully editable
  the same way, and the shadcn CLI can be pointed at this project later if desired.
- All data is static/in-memory — refreshing resets any local interaction (checking off a
  task, revealing a vault password, etc.).
