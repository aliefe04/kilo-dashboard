import { DashboardBackground } from "@/components/dashboard-background";

export default function NotFound() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <DashboardBackground />

      <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center justify-center gap-6 rounded-[var(--radius-shell)] border border-white/10 bg-[linear-gradient(180deg,rgba(19,24,37,0.92),rgba(12,16,26,0.96))] p-8 shadow-[var(--shadow-shell)] backdrop-blur-xl sm:p-12">
        <div className="flex size-16 items-center justify-center rounded-2xl border border-[rgba(255,214,102,0.28)] bg-[rgba(255,214,102,0.1)] shadow-[var(--shadow-glow)]">
          <span className="text-3xl">🔍</span>
        </div>

        <div className="space-y-3 text-center">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Page not found
          </h1>
          <p className="text-base leading-7 text-ink-muted sm:text-lg">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
        </div>

        <a
          href="/"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-[rgba(255,214,102,0.28)] bg-[rgba(255,214,102,0.1)] px-6 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-[rgba(255,214,102,0.18)] focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
        >
          Return to dashboard
        </a>
      </div>
    </main>
  );
}