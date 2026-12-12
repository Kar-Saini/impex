import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Building2,
  Hospital,
  ShieldCheck,
  Users,
} from "lucide-react";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const stats = [
  { label: "Hospitals", value: "12", icon: Hospital },
  { label: "Patients", value: "2,840", icon: Users },
];

const activityBars = [35, 55, 42, 75, 58, 90, 65, 78, 50, 85, 68, 100];

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session?.user) {
    if (session.user.role === "SUPER_ADMIN") {
      redirect("/super-admin");
    }

    if (session.user.role === "HOSPITAL_ADMIN") {
      redirect("/hospital");
    }
  }
  return (
    <main className="min-h-[calc(100dvh-84px)] overflow-x-hidden bg-background text-foreground transition-colors duration-300 lg:h-[calc(100dvh-84px)] lg:min-h-0 lg:overflow-hidden">
      <section className="relative flex h-full items-center overflow-hidden">
        <div className="pointer-events-none absolute -bottom-48 -left-32 h-[380px] w-[380px] rounded-full bg-accent/10 blur-[120px]" />

        <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-4">
          {/* Hero content */}
          <div className="relative z-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1.5 text-[11px] font-medium text-muted backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Healthcare management, reimagined
            </div>

            <h1 className="text-[42px] font-semibold leading-[1.12] tracking-[-0.045em] sm:text-5xl md:text-[54px] xl:text-[56px]">
              Healthcare
              <br />
              management,
              <br />
              <span className="text-primary dark:text-accent">simplified.</span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-7 text-muted sm:text-base">
              One platform to manage hospitals, patients, and everyday
              healthcare operations. Everything connected, everything organized.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/login"
                className="group inline-flex items-center gap-3 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-input-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Get started
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/login"
                className="group inline-flex items-center gap-3 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-surface-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-input-focus"
              >
                Admin sign in
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-5 border-t border-border pt-5 text-xs text-muted sm:text-sm">
              <span className="flex items-center gap-2">
                <ShieldCheck
                  size={16}
                  className="text-primary dark:text-accent"
                />
                Secure access
              </span>

              <span className="flex items-center gap-2">
                <Building2
                  size={16}
                  className="text-primary dark:text-accent"
                />
                Multi-hospital support
              </span>
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="relative z-10 mx-auto w-full max-w-lg">
            <div className="pointer-events-none absolute -inset-4 rounded-[28px] bg-accent/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-black/[0.04] dark:shadow-black/20">
              <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Activity size={16} />
                  </div>

                  <span className="text-sm font-semibold">IMPEX Dashboard</span>
                </div>

                <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[10px] font-medium text-primary dark:text-accent">
                  Overview
                </span>
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.14em] text-subtle">
                      HOSPITAL OVERVIEW
                    </p>

                    <h3 className="mt-1 text-base font-semibold">
                      Welcome back!
                    </h3>
                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-primary dark:text-accent">
                    <Users size={17} />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  {stats.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="rounded-xl border border-border bg-background p-3"
                      >
                        <Icon
                          size={17}
                          className="text-primary dark:text-accent"
                        />

                        <p className="mt-2 text-xs text-muted">{item.label}</p>

                        <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                          {item.value}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 rounded-xl border border-border bg-background p-3 sm:p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold">
                      Hospital activity
                    </span>

                    <span className="text-[10px] font-medium text-primary dark:text-accent">
                      This month
                    </span>
                  </div>

                  <div
                    aria-label="Illustrative hospital activity chart"
                    className="mt-3 flex h-9 items-end gap-2"
                  >
                    {activityBars.map((value, index) => (
                      <div
                        key={index}
                        className="flex-1 rounded-t-sm bg-accent"
                        style={{
                          height: `${value}%`,
                          opacity: 0.5 + index * 0.04,
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 text-[11px] text-muted">
                  <ShieldCheck
                    size={15}
                    className="text-primary dark:text-accent"
                  />
                  Independent hospital access
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
