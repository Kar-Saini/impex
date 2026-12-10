"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Activity, ArrowRight, Eye, EyeOff } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function LoginForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setIsPending(true);

    try {
      const { error: signInError } = await authClient.signIn.email({
        email: email.trim().toLowerCase(),
        password,
        rememberMe: true,
      });

      if (signInError) {
        setError("Invalid email or password. Please try again.");
        return;
      }

      router.replace("/auth/redirect");
      router.refresh();
    } catch {
      setError("Unable to sign in. Please try again.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-8 text-foreground">
      <div className="grid w-full max-w-[820px] overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-[#102F2A]/[0.05] lg:grid-cols-[0.85fr_1.15fr]">
        {/* Branding */}
        <section className="relative hidden min-h-[480px] flex-col justify-between overflow-hidden bg-[#102F2A] p-8 text-white lg:flex">
          <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#49A887]/15 blur-3xl" />

          <div className="relative flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
              <Activity size={18} />
            </div>
            <span className="text-xl font-bold tracking-[-0.06em]">
              IMPEX<span className="text-[#49A887]">.</span>
            </span>
          </div>

          <div className="relative">
            <p className="mb-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9CCBB2]">
              Healthcare management
            </p>
            <h1 className="text-[34px] font-semibold leading-[1.15] tracking-[-0.045em]">
              Healthcare,
              <br />
              <span className="text-[#78C5A3]">in sync.</span>
            </h1>
            <p className="mt-4 max-w-[230px] text-xs leading-6 text-white/55">
              A unified workspace for modern healthcare organisations.
            </p>
          </div>

          <p className="relative text-[10px] text-white/35">
            Healthcare management platform
          </p>
        </section>

        {/* Login */}
        <section className="flex min-h-[430px] items-center justify-center px-6 py-8 sm:px-10 lg:px-12">
          <div className="w-full max-w-[330px]">
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-1.5 text-[11px] font-medium text-muted transition hover:text-[#176B55] dark:hover:text-[#78C5A3]"
            >
              <ArrowRight size={13} className="rotate-180" />
              Back to home
            </Link>

            {/* Mobile brand */}
            <div className="mb-7 flex items-center gap-2.5 lg:hidden">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#102F2A] text-white dark:bg-[#287C61]">
                <Activity size={17} />
              </div>
              <span className="text-xl font-bold tracking-[-0.06em]">
                IMPEX<span className="text-[#49A887]">.</span>
              </span>
            </div>

            <div className="mb-7">
              <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.17em] text-[#176B55] dark:text-[#78C5A3]">
                Welcome back
              </p>
              <h2 className="text-[28px] font-semibold tracking-[-0.045em]">
                Sign in
              </h2>
              <p className="mt-1.5 text-xs text-muted">
                Access your workspace.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-[11px] font-semibold"
                >
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@organisation.com"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isPending}
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-xs text-foreground outline-none transition placeholder:text-muted/70 focus:border-[#49A887] focus:ring-2 focus:ring-[#49A887]/10"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-[11px] font-semibold"
                  >
                    Password
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-[10px] font-semibold text-[#176B55] hover:text-[#49A887] dark:text-[#78C5A3]"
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
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={isPending}
                    className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 pr-10 text-xs text-foreground outline-none transition placeholder:text-muted/70 focus:border-[#49A887] focus:ring-2 focus:ring-[#49A887]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted transition hover:text-[#176B55] dark:hover:text-[#78C5A3]"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-500/20 bg-red-500/5 px-3 py-2.5 text-[11px] text-red-600 dark:text-red-400"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="group mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#176B55] py-2.5 text-xs font-semibold text-white transition hover:bg-[#125541] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#49A887] focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#287C61] dark:hover:bg-[#349273]"
              >
                {isPending ? "Signing in..." : "Sign in"}
                {!isPending && (
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                )}
              </button>
            </form>

            <p className="mt-7 border-t border-border pt-4 text-center text-[10px] text-muted">
              Secure access for authorised personnel.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
