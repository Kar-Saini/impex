"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { HeartPulse, Moon, Sun } from "lucide-react";

export default function AppBar() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <header className="relative z-50 px-4 pt-4">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border border-border px-5 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#26734D] text-white">
            <HeartPulse size={23} />
          </div>

          <div>
            <span className="text-2xl font-bold tracking-tight text-foreground">
              impex
            </span>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
              Healthcare management
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-foreground transition hover:bg-foreground/5"
          >
            <Sun size={19} className="hidden dark:block" />
            <Moon size={19} className="block dark:hidden" />
          </button>

          <Link
            href="/login"
            className="text-sm font-semibold text-foreground transition hover:text-[#39875C]"
          >
            Sign in
          </Link>
        </div>
      </nav>
    </header>
  );
}
