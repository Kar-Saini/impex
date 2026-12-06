import Link from "next/link";
import { ArrowRight, HeartPulse } from "lucide-react";

export default function AppBar() {
  return (
    <header className="relative z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-2xl border border-border bg-surface px-3 sm:h-16 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#26734D] text-white sm:h-10 sm:w-10">
            <HeartPulse size={21} />
          </div>

          <div>
            <span className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              impex
            </span>
            <p className="text-[9px] uppercase tracking-[0.15em] text-muted sm:text-[10px] sm:tracking-[0.2em]">
              Healthcare management
            </p>
          </div>
        </Link>

        <Link
          href="/login"
          className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#26734D] to-[#39875C] px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110 sm:px-5 sm:py-3 sm:text-sm"
        >
          Sign in
          <ArrowRight
            size={15}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </nav>
    </header>
  );
}
