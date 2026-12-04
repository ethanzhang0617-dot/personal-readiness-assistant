import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * A lightweight supporting metric. Deliberately not a card: three of these sit
 * in one row under the primary decision.
 */
export function MetricChip({
  label,
  value,
  hint,
  tone,
  className,
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  tone?: "recovery" | "sleep" | "training" | "heart" | "hrv" | "ai";
  className?: string;
}) {
  return (
    <div className={cn("flex min-w-0 items-start justify-between gap-4 py-3 sm:block sm:px-4", className)}>
      <p className="text-[0.76rem] font-medium text-muted" style={tone ? { color: `var(--metric-${tone})` } : undefined}>{label}</p>
      <div className="min-w-0 text-right sm:mt-1 sm:text-left">
        <p className="text-[1rem] font-semibold tabular-nums leading-tight" style={tone ? { color: `var(--metric-${tone})` } : undefined}>{value}</p>
        {hint ? <p className="mt-0.5 text-[0.72rem] leading-snug text-muted">{hint}</p> : null}
      </div>
    </div>
  );
}

export function MetricChipRow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 divide-y divide-subtle border-y border-subtle sm:grid-cols-2 sm:divide-x sm:divide-y-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
