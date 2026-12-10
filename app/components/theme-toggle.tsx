"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    (() => {
      setMounted(true);
    })();
  }, []);

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="fixed bottom-5 right-5 z-[100] h-11 w-11 rounded-xl border border-border bg-surface shadow-lg"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      title={`Switch to ${isDark ? "light" : "dark"} theme`}
      className="fixed bottom-5 right-5 z-[100] flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-foreground shadow-lg transition hover:bg-surface-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-input-focus"
    >
      {isDark ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  );
}
