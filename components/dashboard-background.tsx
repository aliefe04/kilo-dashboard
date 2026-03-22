type DashboardBackgroundProps = {
  className?: string;
};

export function DashboardBackground({ className = "" }: DashboardBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`.trim()}
    >
      <div className="absolute inset-x-0 top-[-18rem] h-[30rem] bg-[radial-gradient(circle_at_center,rgba(255,199,92,0.22),transparent_60%)] blur-3xl" />
      <div className="absolute right-[-8rem] top-24 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(74,185,255,0.24),transparent_62%)] blur-3xl" />
      <div className="absolute left-[-10rem] top-1/3 h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(104,255,218,0.16),transparent_65%)] blur-3xl" />
      <div className="absolute inset-x-0 top-32 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      <div className="absolute inset-x-6 top-[24rem] h-px bg-gradient-to-r from-transparent via-brand/20 to-transparent sm:inset-x-10 lg:inset-x-20" />
    </div>
  );
}
