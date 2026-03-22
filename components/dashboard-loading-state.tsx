import { DashboardBackground } from "@/components/dashboard-background";

function LoadingBlock({ className }: Readonly<{ className: string }>) {
  return <div className={`animate-pulse rounded-2xl bg-[rgba(255,255,255,0.08)] ${className}`} />;
}

export function DashboardLoadingState() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <DashboardBackground />

      <div className="relative mx-auto flex w-full max-w-[var(--content-width)] flex-col gap-4 rounded-[var(--radius-shell)] border border-white/10 bg-[linear-gradient(180deg,rgba(19,24,37,0.92),rgba(12,16,26,0.96))] p-4 shadow-[var(--shadow-shell)] backdrop-blur-xl sm:gap-6 sm:p-6 lg:p-8">
        <header className="flex flex-col gap-4 rounded-[calc(var(--radius-shell)-0.5rem)] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-4 py-4 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl border border-[rgba(255,214,102,0.28)] bg-[rgba(255,214,102,0.1)] shadow-[var(--shadow-glow)]">
              <div className="size-5 rounded-md border border-brand/70 bg-[linear-gradient(135deg,rgba(255,214,102,0.92),rgba(92,190,255,0.4))]" />
            </div>
            <div className="space-y-2">
              <LoadingBlock className="h-3 w-28" />
              <LoadingBlock className="h-4 w-48" />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <LoadingBlock className="h-11 w-36 rounded-full" />
            <LoadingBlock className="h-11 w-32 rounded-full" />
          </div>
        </header>

        <section className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.9fr)]">
          <div className="rounded-[var(--radius-panel)] border border-white/10 bg-[linear-gradient(160deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-5 shadow-[var(--shadow-panel)] sm:p-7">
            <div className="space-y-4">
              <LoadingBlock className="h-3 w-40" />
              <LoadingBlock className="h-12 w-full max-w-3xl" />
              <LoadingBlock className="h-6 w-full max-w-2xl" />
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <LoadingBlock className="h-24 w-full" />
              <LoadingBlock className="h-24 w-full" />
              <LoadingBlock className="h-24 w-full" />
              <LoadingBlock className="h-24 w-full" />
            </div>
          </div>

          <aside className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <LoadingBlock className="h-40 w-full" />
            <LoadingBlock className="h-40 w-full" />
          </aside>
        </section>

        <section className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
          <LoadingBlock className="h-72 w-full" />
          <LoadingBlock className="h-72 w-full" />
          <LoadingBlock className="h-72 w-full" />
          <LoadingBlock className="h-72 w-full" />
        </section>

        <section className="rounded-[var(--radius-panel)] border border-white/10 bg-[rgba(255,255,255,0.04)] p-5 sm:p-6">
          <div className="grid gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(18rem,0.75fr)]">
            <LoadingBlock className="h-64 w-full" />
            <LoadingBlock className="h-64 w-full" />
          </div>
        </section>
      </div>
    </main>
  );
}
