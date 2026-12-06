import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Building2,
  Hospital,
  ShieldCheck,
  Users,
} from "lucide-react";

export default function Home() {
  const stats = [
    { label: "Hospitals", value: "12", icon: Hospital },
    { label: "Patients", value: "2,840", icon: Users },
  ];

  return (
    <main className="min-h-[calc(100dvh-80px)] overflow-x-hidden bg-background text-foreground lg:h-[calc(100dvh-80px)] lg:min-h-0 lg:overflow-hidden">
      <section className="relative flex h-full items-center overflow-hidden">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#26734D]/10 blur-[120px]" />

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 py-8 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:py-2">
          <div className="relative z-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-[11px] font-medium text-muted sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#40A76E]" />
              Healthcare management, reimagined
            </div>

            <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl xl:text-[64px]">
              Healthcare
              <br />
              management,
              <br />
              <span className="text-[#39875C]">simplified.</span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-6 text-muted sm:text-base sm:leading-7 lg:text-lg">
              One platform to manage hospitals, patients, and everyday
              healthcare operations. Everything connected, everything organized.
            </p>

            <div className="mt-5">
              <Link
                href="/login"
                className="flex w-fit items-center gap-3 rounded-xl bg-[#26734D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D603F] sm:px-6"
              >
                Get started <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 border-t border-border pt-4 text-xs text-muted sm:gap-5 sm:text-sm">
              <span className="flex items-center gap-2">
                <ShieldCheck size={17} className="text-[#39875C]" />
                Secure access
              </span>

              <span className="flex items-center gap-2">
                <Building2 size={17} className="text-[#39875C]" />
                Multi-hospital support
              </span>
            </div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-xl">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-[#1C3026]/[0.06]">
              <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#26734D] text-white">
                    <Activity size={17} />
                  </div>
                  <span className="text-xs font-semibold sm:text-sm">
                    IMPEX Dashboard
                  </span>
                </div>

                <span className="text-[11px] text-muted sm:text-xs">
                  Overview
                </span>
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] tracking-wider text-muted sm:text-[11px]">
                      HOSPITAL OVERVIEW
                    </p>
                    <h3 className="mt-1 text-base font-semibold sm:text-lg">
                      Welcome back!
                    </h3>
                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D9EBDD] text-[#26734D]">
                    <Users size={18} />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  {stats.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-border p-3 sm:p-4"
                    >
                      <item.icon size={19} className="text-[#39875C]" />
                      <p className="mt-2 text-xs text-muted sm:text-sm">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xl font-bold sm:text-3xl">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-xl border border-border p-3 sm:p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold sm:text-sm">
                      Hospital activity
                    </span>
                    <span className="text-[11px] text-[#39875C] sm:text-xs">
                      This month
                    </span>
                  </div>

                  <div className="mt-3 flex h-10 items-end gap-2">
                    {[35, 55, 42, 75, 58, 90, 65, 78, 50, 85, 68, 100].map(
                      (v, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t-sm bg-[#70A984]"
                          style={{
                            height: `${v}%`,
                            opacity: 0.5 + i * 0.04,
                          }}
                        />
                      ),
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 text-[11px] text-muted sm:text-xs">
                  <ShieldCheck size={16} className="text-[#39875C]" />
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
