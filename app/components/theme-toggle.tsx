"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
      className="fixed bottom-5 right-5 z-[100] flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-foreground shadow-lg transition hover:bg-foreground/5"
    >
      <Sun size={19} className="hidden dark:block" />
      <Moon size={19} className="block dark:hidden" />
    </button>
  );
}
