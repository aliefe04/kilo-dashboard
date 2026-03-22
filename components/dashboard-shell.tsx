import type { ReactNode } from "react";

import { DashboardBackground } from "@/components/dashboard-background";
import { SectionHeading } from "@/components/section-heading";

const railItems = [
  { label: "Focus", value: "Free-tier discovery" },
  { label: "Surface", value: "Single-page model ops view" },
  { label: "State", value: "Static shell only" },
];

const signalCards = [
  {
    title: "Free-model watchtower",
    description:
      "Prime space for the no-cost model feed, ranking signals, and fast triage once data wiring lands.",
    meta: "Hero panel",
  },
  {
    title: "Provider pulse",
    description:
      "Reserved for upstream availability, provider density, and context-window snapshots in a compact grid.",
    meta: "Insight panel",
  },
  {
    title: "Workspace compare lane",
    description:
      "A side-by-side compare rail with room for favorites, shortlist memory, and local draft decisions.",
    meta: "Action panel",
  },
];

const placeholderPanels = [
  {
    heading: "Filters and ranking",
    body: "Slots for search, provider toggles, modality chips, and sorting controls without locking the shell to data yet.",
  },
  {
    heading: "Model detail stream",
    body: "Primary canvas for dense cards, context-window metadata, pricing markers, and future compare actions.",
  },
  {
    heading: "Analyst notes",
    body: "Secondary column for watchlists, release callouts, change deltas, and saved evaluations.",
  },
];

function ShellBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex min-h-11 items-center rounded-full border border-white/10 bg-[rgba(255,255,255,0.06)] px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.26em] text-ink-muted backdrop-blur-sm">
      {children}
    </span>
  );
}

export function DashboardShell() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <DashboardBackground />

      <div className="relative mx-auto flex w-full max-w-[var(--content-width)] flex-col gap-4 rounded-[var(--radius-shell)] border border-white/10 bg-[linear-gradient(180deg,rgba(19,24,37,0.92),rgba(12,16,26,0.96))] p-4 shadow-[var(--shadow-shell)] backdrop-blur-xl sm:gap-6 sm:p-6 lg:p-8">
        <header className="flex flex-col gap-4 rounded-[calc(var(--radius-shell)-0.5rem)] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-4 py-4 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-2xl border border-[rgba(255,214,102,0.28)] bg-[rgba(255,214,102,0.1)] shadow-[var(--shadow-glow)]">
                <div className="size-5 rounded-md border border-brand/70 bg-[linear-gradient(135deg,rgba(255,214,102,0.92),rgba(92,190,255,0.4))]" />
              </div>
              <div>
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.34em] text-accent">
                  Kilo dashboard shell
                </p>
                <p className="text-sm text-ink-muted">Single-page model command surface</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <ShellBadge>responsive 375-1440</ShellBadge>
            <ShellBadge>ready for data wiring</ShellBadge>
          </div>
        </header>

        <section className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.9fr)]">
          <div className="relative overflow-hidden rounded-[var(--radius-panel)] border border-white/10 bg-[linear-gradient(160deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-5 shadow-[var(--shadow-panel)] sm:p-7">
            <div className="absolute right-0 top-0 h-32 w-32 bg-[radial-gradient(circle_at_center,rgba(255,199,92,0.26),transparent_70%)] blur-2xl" />
            <div className="relative space-y-8">
              <div className="space-y-4">
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.36em] text-brand">
                  Model intelligence / shell system / subtask 03
                </p>
                <div className="space-y-4">
                  <h1 className="max-w-4xl font-display text-4xl font-semibold tracking-tightest text-ink sm:text-5xl lg:text-6xl">
                    A sharper frame for scanning Kilo models like a live engineering surface.
                  </h1>
                  <p className="max-w-2xl text-base leading-8 text-ink-muted sm:text-lg">
                    This shell establishes the dashboard personality, hierarchy, and spacing system before live model data, filters, and persistence arrive.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {railItems.map((item) => (
                  <article
                    key={item.label}
                    className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(0,0,0,0.16)] p-4"
                  >
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.28em] text-ink-muted">
                      {item.label}
                    </p>
                    <p className="mt-3 text-sm font-medium leading-6 text-ink sm:text-base">
                      {item.value}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <aside className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {signalCards.map((card) => (
              <article
                key={card.title}
                className="rounded-[var(--radius-panel)] border border-white/10 bg-[linear-gradient(180deg,rgba(17,22,33,0.92),rgba(12,16,25,0.82))] p-5 shadow-[var(--shadow-panel)]"
              >
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.3em] text-accent">
                  {card.meta}
                </p>
                <h2 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink">
                  {card.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-ink-muted">{card.description}</p>
              </article>
            ))}
          </aside>
        </section>

        <section className="space-y-5 rounded-[var(--radius-panel)] border border-white/10 bg-[rgba(255,255,255,0.04)] p-5 sm:p-6">
          <SectionHeading
            eyebrow="System map"
            title="Composable sections sized for search, spotlight, compare, and detail density"
            description="The layout keeps a spacious hero at the top, then transitions into a modular content grid that can accept data-heavy controls without becoming visually flat."
            action={<ShellBadge>modular sections</ShellBadge>}
          />

          <div className="grid gap-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1.8fr)_minmax(0,1fr)]">
            {placeholderPanels.map((panel, index) => (
              <article
                key={panel.heading}
                className={`rounded-[var(--radius-panel)] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.025))] p-5 ${
                  index === 1 ? "xl:min-h-[22rem]" : "xl:min-h-[18rem]"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                    {panel.heading}
                  </h3>
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-ink-muted">
                    0{index + 1}
                  </span>
                </div>
                <p className="mt-4 max-w-sm text-sm leading-7 text-ink-muted">{panel.body}</p>

                <div className="mt-8 space-y-3">
                  <div className="h-11 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.05)]" />
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1 3xl:grid-cols-2">
                    <div className="h-28 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(0,0,0,0.14)]" />
                    <div className="h-28 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(0,0,0,0.14)]" />
                  </div>
                  <div className="h-24 rounded-2xl border border-dashed border-[rgba(255,214,102,0.24)] bg-[rgba(255,214,102,0.06)]" />
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
