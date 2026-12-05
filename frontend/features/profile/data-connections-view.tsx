import Link from "next/link";
import { ArrowUpRight, HeartPulse, LockKeyhole, Dumbbell } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/ui/section";
import { DATA_SOURCES } from "@/lib/data-integrations";

export function DataConnectionsView() {
  return (
    <div className="max-w-[46rem] space-y-7">
      <PageHeader back={{ href: "/profile", label: "Profile" }} eyebrow="Your data" title="Data Connections"
        description="Bring training and recovery records together when supported connections become available." />

      <Section title="Training data" tone="training" divided={false}>
        <div id="xunji" className="scroll-mt-24 hairline flex items-start gap-3 py-4">
          <Dumbbell className="mt-0.5 h-5 w-5 shrink-0 text-training" aria-hidden />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="text-[0.94rem] font-semibold">Xunji</h3>
              <span className="text-[0.75rem] font-medium text-muted">Coming soon</span>
            </div>
            <p className="mt-1 text-[0.8rem] leading-relaxed text-secondary">Import from Xunji</p>
            <p className="mt-2 text-[0.82rem] leading-relaxed text-secondary">Xunji training import is coming soon. Once connected, you can bring in workout records without entering them twice.</p>
            <p className="mt-2 text-[0.76rem] leading-relaxed text-muted">Planned fields include session date, exercises, sets, repetitions and weight when available. RPE and RIR remain optional; missing values will not be invented. Exercise names keep their original source until a mapping is verified.</p>
            <p className="mt-2 text-[0.76rem] leading-relaxed text-muted">A future connection will require your authorization. Imported records will be reviewed and checked for duplicates before saving; existing manual records will not be overwritten.</p>
          </div>
        </div>
      </Section>

      <Section title="Physiology and recovery" tone="hrv">
        <div id="wearables" className="scroll-mt-24">
          <p className="mb-3 text-[0.82rem] leading-relaxed text-secondary">Sync Wearable Data will become available after supported authorization and measurement checks are in place. Your current check-in remains manual.</p>
          <ul className="divide-y divide-subtle border-y border-subtle">
            {DATA_SOURCES.filter((source) => source.kind === "wearable").map((source) => (
              <li key={source.id} className="flex min-h-16 items-center gap-3 py-3">
                <HeartPulse className="h-5 w-5 shrink-0 text-hrv" aria-hidden />
                <div className="min-w-0 flex-1">
                  <span className="block text-[0.88rem] font-medium">{source.name}</span>
                  <span className="block text-[0.72rem] leading-relaxed text-muted">
                    {source.id === "apple-health" ? "Apple Watch data would be accessed through a supported Apple Health connection, not as a second copy." : "Availability depends on a supported Garmin authorization path."}
                  </span>
                </div>
                <span className="shrink-0 text-[0.72rem] font-medium text-muted">Coming soon</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[0.76rem] leading-relaxed text-muted">Potential signals include resting heart rate, sleep and HRV, subject to device support and data quality. Apple Health HRV recorded as SDNN cannot replace the RMSSD or lnRMSSD used in the current readiness model.</p>
          <p className="mt-2 text-[0.76rem] leading-relaxed text-muted">This web app cannot read iPhone HealthKit directly. A future Apple Health connection would need an authorized iOS app or supported bridge.</p>
        </div>
      </Section>

      <Section title="Data control" tone="accent">
        <div className="flex items-start gap-3 py-2">
          <LockKeyhole className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
          <div className="space-y-2 text-[0.8rem] leading-relaxed text-secondary">
            <p>No external account is connected. There is no authorization, last sync time or import history to show yet.</p>
            <p>Future access will require your consent and only the permissions needed for the data you choose. You will be able to review source, quality and conflicts before records are saved, and disconnect a source later.</p>
            <Link href="/profile/data" className="inline-flex min-h-11 items-center gap-1 font-medium text-accent">
              Current browser data and backups <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
