"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { CheckInPrompt } from "@/components/check-in-prompt";
import { useLocale } from "@/components/locale-provider";
import { MetricChip, MetricChipRow } from "@/components/metric-chip";
import { ReadinessRing } from "@/components/readiness-ring";
import { StatePanel } from "@/components/state-panel";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatNumber } from "@/lib/format";
import { useUserState } from "@/lib/state-provider";
import type { TrainingRecommendation, WeeklyExposure } from "@/types/api";
import { cn } from "@/lib/utils";

// Today: what should I do today?
//
// Three layers, never equal in weight — the readiness hero (how ready am I),
// the recommendation (what am I training), and three light supporting metrics.
// Everything else is a deliberate destination.

/** The exposure row that belongs to today's focus, so the number is meaningful. */
function focusExposure(exposure: WeeklyExposure | undefined, recommendation: TrainingRecommendation) {
  if (!exposure) return null;
  const wanted = [recommendation.focus, ...recommendation.muscle_groups]
    .filter((value): value is string => Boolean(value))
    .map((value) => value.toLowerCase());
  return (
    exposure.groups.find((group) => wanted.includes(group.group.toLowerCase())) ??
    exposure.groups.find((group) =>
      wanted.some((value) => value.includes(group.group.toLowerCase()) || group.group.toLowerCase().includes(value)),
    ) ??
    null
  );
}

function todayLabel(value: string | null | undefined, locale: string): string {
  const date = value ? new Date(`${value}T00:00:00`) : new Date();
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" });
}

export function TodayView() {
  const { locale } = useLocale();
  const { ready, today, waking } = useUserState();

  if (!ready) {
    return (
      <div className="space-y-5">
        {waking ? (
          <p className="text-[0.8rem] text-muted">Waking your training data…</p>
        ) : null}
        <div className="space-y-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-8 w-40" />
        </div>
        <Skeleton className="h-20 w-40" />
        <Skeleton className="h-14 w-full" />
        <Skeleton className="h-8 w-2/3" />
      </div>
    );
  }

  if (!today) {
    return (
      <StatePanel
        tone="error"
        title="We couldn't load today's guidance"
        body="Your training data did not respond. Check your connection and reload — nothing has been lost."
      />
    );
  }

  const { profile, readiness, training, why } = today;
  const recommendation = training.recommendation;
  const range = recommendation.estimated_duration_min_range;
  const duration = range && range.length > 1 ? `${range[0]}–${range[1]} min` : recommendation.duration;
  const rir = recommendation.rir_guidance ? recommendation.rir_guidance.replace(/RIR/i, "").trim() : null;
  const reason = recommendation.rationale?.[0] ?? why.headline;
  const confidence = recommendation.recommendation_confidence ?? null;
  const exposure = focusExposure(training.exposure, recommendation);
  const adaptation = recommendation.adaptation ?? null;

  return (
    <div className="space-y-8">
      <header>
        <p className="text-[0.84rem] text-muted">{todayLabel(readiness.assessment_date, locale)} · {profile.name}</p>
        <div className="flex items-end justify-between gap-5">
          <h1 className="title-page mt-2">Today</h1>
          <p className="hidden text-right text-[0.76rem] leading-relaxed text-muted sm:block">
            {profile.training_goal}<br />{profile.training_split_preference}
          </p>
        </div>
      </header>

      {readiness.safety_active ? (
        <StatePanel
          tone="error"
          title="Safety routing is active"
          body={`Recorded safety flags: ${readiness.safety_flags.join(", ") || "a current safety concern"}. Normal workout guidance is disabled; seek appropriate professional assessment for acute or concerning symptoms.`}
        />
      ) : null}

      <section className="border-b border-subtle pb-8" aria-labelledby="today-readiness">
        <h2 id="today-readiness" className="sr-only">Readiness</h2>
        <div className="grid gap-5 md:grid-cols-[minmax(0,auto)_1fr] md:items-end md:gap-12">
          <ReadinessRing
            index={readiness.index}
            max={readiness.index_scale?.max ?? 100}
            status={readiness.status}
            size={180}
          />
          <div className="max-w-[39rem]">
            <p className="text-[0.9rem] leading-relaxed text-secondary">
              {readiness.explanation ?? "No readiness interpretation is available for today."}
            </p>
            <Link href="/readiness" className="mt-3 inline-flex min-h-10 items-center text-[0.86rem] font-medium text-accent">
              View readiness →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-subtle pb-8" aria-labelledby="today-session">
        <p className="text-[0.82rem] font-semibold text-training">Today&apos;s recommendation</p>
        <div className="mt-2 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <h2 id="today-session" className="title-hero">{recommendation.primary_name}</h2>
            <p className="mt-2 text-[0.9rem] text-secondary">
              {[recommendation.session_demand, duration, rir ? `${rir} RIR` : null].filter(Boolean).join(" · ")}
            </p>
            {adaptation && adaptation.direction !== "none" ? (
              <p className="mt-2 text-[0.8rem] leading-snug text-accent">
                {adaptation.label}
                {adaptation.from && adaptation.to ? ` · ${adaptation.from} → ${adaptation.to} demand` : ""}
              </p>
            ) : null}
            {reason ? <p className="mt-4 max-w-[41rem] text-[0.85rem] leading-relaxed text-muted">{reason}</p> : null}
          </div>
          <Link
            href="/train"
            className={cn(buttonVariants({ size: "lg" }), "w-full shrink-0 md:w-auto")}
            aria-label="Start session"
          >
            Start Session
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section aria-label="Supporting metrics">
        <MetricChipRow>
          <MetricChip
            label="Exposure"
            tone="training"
            value={
              exposure && exposure.target
                ? `${formatNumber(exposure.value)} / ${formatNumber(exposure.target)}`
                : exposure ? formatNumber(exposure.value) : "—"
            }
            hint={exposure?.group ?? "No target set"}
          />
          <MetricChip label="Evidence" tone="ai" value={confidence?.state ?? "—"} hint="Recommendation confidence" />
        </MetricChipRow>
      </section>

      <nav aria-label="Secondary" className="flex flex-wrap gap-x-7 gap-y-1">
        <Link href="/decision-trace" className="flex min-h-11 items-center text-[0.86rem] font-medium text-accent">
          Why this recommendation →
        </Link>
        <Link href="/decision-explorer" className="flex min-h-11 items-center text-[0.86rem] font-medium text-accent">
          What if? →
        </Link>
      </nav>

      <CheckInPrompt />

      <p className="flex items-center gap-1.5 pb-2 text-[0.72rem] leading-relaxed text-muted">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden />
        Decision support only. Not a medical device, diagnosis or injury prediction.
      </p>
    </div>
  );
}
