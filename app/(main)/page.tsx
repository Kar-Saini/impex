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

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-6 py-2 lg:grid-cols-2 lg:gap-14">
          <div className="relative z-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E7EEE8] px-3 py-2 text-xs font-medium text-[#718077] dark:border-[#2A3D32] dark:text-[#A2B6A9]">
              <span className="h-2 w-2 rounded-full bg-[#40A76E]" />
              Healthcare management, reimagined
            </div>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight md:text-6xl xl:text-[64px]">
              Healthcare
              <br />
              management,
              <br />
              <span className="text-[#39875C]">simplified.</span>
            </h1>

            <p className="mt-4 max-w-lg text-base leading-7 text-[#718077] dark:text-[#A2B6A9] lg:text-lg">
              One platform to manage hospitals, patients, and everyday
              healthcare operations. Everything connected, everything organized.
            </p>

            <div className="mt-5">
              <Link
                href="/login"
                className="flex w-fit items-center gap-3 rounded-xl bg-[#26734D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D603F]"
              >
                Get started <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-5 border-t border-[#E7EEE8] pt-4 text-sm text-[#718077] dark:border-[#2A3D32] dark:text-[#A2B6A9]">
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
            <div className="overflow-hidden rounded-2xl border border-[#E7EEE8] bg-white shadow-xl dark:border-[#2A3D32] dark:bg-[#182720]">
              <div className="flex items-center justify-between border-b border-[#E7EEE8] px-5 py-3 dark:border-[#2A3D32]">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#26734D] text-white">
                    <Activity size={17} />
                  </div>
                  <span className="text-sm font-semibold">IMPEX Dashboard</span>
                </div>

                <span className="text-xs text-[#718077] dark:text-[#A2B6A9]">
                  Overview
                </span>
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] tracking-wider text-[#718077] dark:text-[#A2B6A9]">
                      HOSPITAL OVERVIEW
                    </p>
                    <h3 className="mt-1 text-lg font-semibold">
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
                      className="rounded-xl border border-[#E7EEE8] p-4 dark:border-[#2A3D32]"
                    >
                      <item.icon size={20} className="text-[#39875C]" />
                      <p className="mt-2 text-sm text-[#718077] dark:text-[#A2B6A9]">
                        {item.label}
                      </p>
                      <p className="mt-1 text-2xl font-bold sm:text-3xl">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-xl border border-[#E7EEE8] p-4 dark:border-[#2A3D32]">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">
                      Hospital activity
                    </span>
                    <span className="text-xs text-[#39875C]">This month</span>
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

                <div className="mt-3 flex items-center gap-2 text-xs text-[#718077] dark:text-[#A2B6A9]">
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
