"use client";

import { statusHeadline, statusVar } from "@/lib/format";
import { cn } from "@/lib/utils";

/**
 * A direct, accessible readiness value. The status remains a word and a colour;
 * the score keeps its original units and API contract without gauge chrome.
 */
export function ReadinessRing({
  index,
  max = 100,
  status,
  caption = "Readiness",
  size = 208,
  className,
}: {
  index: number | null;
  max?: number;
  status: string;
  caption?: string;
  size?: number;
  className?: string;
}) {
  const large = size >= 200;
  const spoken = index === null
    ? `${caption}: not available today`
    : `${caption} ${index} out of ${max}. ${statusHeadline(status)}.`;

  return (
    <div className={cn("inline-flex flex-col items-start", className)} role="img" aria-label={spoken}>
      <div className="flex items-baseline gap-3" aria-hidden="true">
        <span
          className="font-semibold leading-none tracking-[-0.075em] tabular-nums"
          style={{ fontSize: large ? "clamp(5.5rem, 18vw, 7.25rem)" : "clamp(5rem, 17vw, 6rem)", color: statusVar(status) }}
        >
          {index ?? "—"}
        </span>
        <span className="text-[1.2rem] font-medium text-muted">/ {max}</span>
      </div>
      <div className="mt-1 flex items-baseline gap-3" aria-hidden="true">
        <span className="text-[0.82rem] font-medium text-muted">{caption}</span>
        <span className="text-[0.82rem] font-semibold" style={{ color: statusVar(status) }}>
          {statusHeadline(status)}
        </span>
      </div>
    </div>
  );
}
