import { DashboardBackground } from "@/components/dashboard-background";
import { DashboardLoadingState } from "@/components/dashboard-loading-state";

export default function Loading() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <DashboardBackground />

      <div className="relative mx-auto flex w-full max-w-[var(--content-width)] flex-col gap-4 rounded-[var(--radius-shell)] border border-white/10 bg-[linear-gradient(180deg,rgba(19,24,37,0.92),rgba(12,16,26,0.96))] p-4 shadow-[var(--shadow-shell)] backdrop-blur-xl sm:gap-6 sm:p-6 lg:p-8">
        <DashboardLoadingState />
      </div>
    </main>
  );
}
