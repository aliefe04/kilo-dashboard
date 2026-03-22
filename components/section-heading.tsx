import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl space-y-3">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.34em] text-accent">
          {eyebrow}
        </p>
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-semibold tracking-tightest text-ink sm:text-3xl">
            {title}
          </h2>
          <p className="max-w-xl text-sm leading-7 text-ink-muted sm:text-base">
            {description}
          </p>
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
