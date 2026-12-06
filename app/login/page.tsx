"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, HeartPulse } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background px-5 py-6 text-foreground">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-surface shadow-lg shadow-[#1C3026]/[0.06] lg:grid-cols-[0.9fr_1.1fr]">
        <section className="relative hidden min-h-[520px] flex-col justify-between overflow-hidden bg-[#173D2B] p-11 text-white lg:flex xl:p-14">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-[#39875C]/20 blur-3xl" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <HeartPulse size={26} />
            </div>
            <span className="text-2xl font-bold tracking-tight">IMPEX</span>
          </div>

          <div className="relative z-10">
            <h1 className="text-5xl font-semibold leading-[1.12] tracking-tight xl:text-6xl">
              Healthcare
              <br />
              management,
              <br />
              <span className="text-[#80D6A0]">simplified.</span>
            </h1>
            <div className="mt-7 h-1 w-14 rounded-full bg-[#80D6A0]" />
          </div>

          <p className="relative z-10 text-sm text-white/50">
            Healthcare management platform
          </p>
        </section>

        <section className="flex min-h-[520px] items-center justify-center px-7 py-10 sm:px-14 lg:px-14 xl:px-20">
          <div className="w-full max-w-[400px]">
            <Link
              href="/"
              className="mb-9 inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 py-2 text-xs font-medium text-foreground transition hover:border-[#39875C]/50 hover:bg-[#39875C]/5"
            >
              <ArrowRight className="rotate-180" size={14} />
              Back to home
            </Link>

            <div className="mb-9 flex items-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#26734D] text-white">
                <HeartPulse size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tight">IMPEX</span>
            </div>

            <div className="mb-9">
              <h2 className="text-4xl font-semibold tracking-tight">Sign in</h2>
              <p className="mt-3 text-base text-muted">
                Access your workspace.
              </p>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2.5 block text-sm font-medium"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-border bg-background px-4 py-4 text-base outline-none transition placeholder:text-muted/60 focus:border-[#39875C] focus:ring-4 focus:ring-[#39875C]/10"
                />
              </div>

              <div>
                <div className="mb-2.5 flex items-center justify-between">
                  <label htmlFor="password" className="text-sm font-medium">
                    Password
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-sm font-semibold text-[#39875C] hover:text-[#26734D]"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full rounded-xl border border-border bg-background px-4 py-4 pr-12 text-base outline-none transition placeholder:text-muted/60 focus:border-[#39875C] focus:ring-4 focus:ring-[#39875C]/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted transition hover:text-foreground"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#26734D] py-4 text-base font-semibold text-white transition hover:bg-[#1D603F]"
              >
                Sign in
                <ArrowRight size={19} />
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
