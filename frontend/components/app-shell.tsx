import type { ReactNode } from "react";

import { BottomNav } from "@/components/bottom-nav";
import { SideNav } from "@/components/side-nav";

/**
 * Application shell.
 *
 * Compact app header, content column, native-style bottom bar on phones and a
 * quiet sidebar on desktop. The bottom padding clears the fixed bar plus the
 * iOS safe area so nothing can collide with navigation.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh bg-background">
      <SideNav />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-12 items-center justify-between gap-3 border-b border-subtle bg-background/95 px-6 backdrop-blur-xl lg:h-14 lg:px-12">
          <span className="text-[0.8rem] font-semibold tracking-tight text-foreground lg:hidden">
            Adaptive Training
          </span>
          <span className="hidden lg:block" aria-hidden />
          <span className="text-[0.66rem] font-medium tracking-[0.08em] text-muted">V1.5.1</span>
        </header>
        <main className="mx-auto w-full max-w-[48rem] flex-1 px-6 pb-[calc(env(safe-area-inset-bottom)+6rem)] pt-7 lg:max-w-[78rem] lg:px-12 lg:pb-20 lg:pt-11">
          {children}
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
