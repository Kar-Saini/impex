import { Suspense } from "react";
import AppBar from "@/app/components/app-bar";

function AppBarFallback() {
  return (
    <header className="relative z-50 px-5 pt-4 sm:px-8 sm:pt-5">
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-xl border border-border bg-surface px-4 sm:px-6">
        <span className="text-xl font-bold tracking-tight">
          IMPEX<span className="text-accent">.</span>
        </span>
      </nav>
    </header>
  );
}

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Suspense fallback={<AppBarFallback />}>
        <AppBar />
      </Suspense>

      {children}
    </>
  );
}
