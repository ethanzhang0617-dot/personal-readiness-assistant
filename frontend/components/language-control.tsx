"use client";

import { useLocale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

/** A plain settings row. The locale preference is separate from athlete data. */
export function LanguageControl({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useLocale();
  return (
    <label className={cn("flex items-center justify-between gap-4", compact ? "text-[0.75rem]" : "min-h-14 border-y border-subtle text-[0.86rem]") }>
      <span className="font-medium">Language</span>
      <select
        aria-label="Language"
        value={locale}
        onChange={(event) => setLocale(event.target.value as "zh-CN" | "en-US")}
        className={cn("min-h-11 rounded-[var(--radius-control)] bg-surface-muted px-3 text-right", compact ? "w-[8rem] text-[0.75rem]" : "w-[9rem] text-[0.86rem]")}
      >
        <option value="zh-CN">简体中文</option>
        <option value="en-US">English</option>
      </select>
    </label>
  );
}
