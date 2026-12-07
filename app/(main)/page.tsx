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
    <main className="min-h-[calc(100dvh-84px)] overflow-x-hidden bg-[#F8FAF7] text-[#172A22] transition-colors duration-300 dark:bg-[#0B1713] dark:text-[#EDF5EF] lg:h-[calc(100dvh-84px)] lg:min-h-0 lg:overflow-hidden">
      <section className="relative flex h-full items-center overflow-hidden">
        {/* Background accent */}
        <div className="pointer-events-none absolute -bottom-48 -left-32 h-[380px] w-[380px] rounded-full bg-[#176B55]/10 blur-[120px] dark:bg-[#176B55]/15" />

        <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-4">
          {/* Hero content */}
          <div className="relative z-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#DCE7DE] bg-white/70 px-3 py-1.5 text-[11px] font-medium text-[#66756D] backdrop-blur-sm dark:border-[#294237] dark:bg-[#14231D]/70 dark:text-[#A2B3AA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#49A887]" />
              Healthcare management, reimagined
            </div>

            <h1 className="text-[42px] font-semibold leading-[1.12] tracking-[-0.045em] sm:text-5xl md:text-[54px] xl:text-[56px]">
              Healthcare
              <br />
              management,
              <br />
              <span className="text-[#176B55] dark:text-[#49A887]">
                simplified.
              </span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#66756D] dark:text-[#A2B3AA] sm:text-base">
              One platform to manage hospitals, patients, and everyday
              healthcare operations. Everything connected, everything organized.
            </p>

            <div className="mt-7 flex gap-4">
              <Link
                href="/login"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#176B55] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#176B55]/10 transition duration-200 hover:-translate-y-0.5 hover:bg-[#125541] hover:shadow-lg hover:shadow-[#176B55]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#49A887] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAF7] dark:bg-[#287C61] dark:hover:bg-[#349273] dark:focus-visible:ring-offset-[#0B1713]"
              >
                Get started
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/super-admin"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#176B55] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#176B55]/10 transition duration-200 hover:-translate-y-0.5 hover:bg-[#125541] hover:shadow-lg hover:shadow-[#176B55]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#49A887] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAF7] dark:bg-[#287C61] dark:hover:bg-[#349273] dark:focus-visible:ring-offset-[#0B1713]"
              >
                Super Admin
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-5 border-t border-[#DCE7DE] pt-5 text-xs text-[#66756D] dark:border-[#294237] dark:text-[#A2B3AA] sm:text-sm">
              <span className="flex items-center gap-2">
                <ShieldCheck
                  size={16}
                  className="text-[#287C61] dark:text-[#49A887]"
                />
                Secure access
              </span>

              <span className="flex items-center gap-2">
                <Building2
                  size={16}
                  className="text-[#287C61] dark:text-[#49A887]"
                />
                Multi-hospital support
              </span>
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="relative z-10 mx-auto w-full max-w-lg">
            <div className="pointer-events-none absolute -inset-4 rounded-[28px] bg-[#49A887]/8 blur-2xl dark:bg-[#49A887]/5" />

            <div className="relative overflow-hidden rounded-2xl border border-[#DCE7DE] bg-white shadow-xl shadow-[#102F2A]/[0.06] dark:border-[#294237] dark:bg-[#14231D] dark:shadow-black/20">
              {/* Dashboard header */}
              <div className="flex items-center justify-between border-b border-[#E4ECE5] px-4 py-3 dark:border-[#294237] sm:px-5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#176B55] text-white dark:bg-[#287C61]">
                    <Activity size={16} />
                  </div>

                  <span className="text-sm font-semibold text-[#172A22] dark:text-[#EDF5EF]">
                    IMPEX Dashboard
                  </span>
                </div>

                <span className="rounded-full bg-[#E8F1EB] px-2.5 py-1 text-[10px] font-medium text-[#176B55] dark:bg-[#203B30] dark:text-[#78C5A3]">
                  Overview
                </span>
              </div>

              <div className="p-4 sm:p-5">
                {/* Overview heading */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.14em] text-[#819087] dark:text-[#91A69A]">
                      HOSPITAL OVERVIEW
                    </p>

                    <h3 className="mt-1 text-base font-semibold text-[#172A22] dark:text-[#EDF5EF]">
                      Welcome back!
                    </h3>
                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8F1EB] text-[#176B55] dark:bg-[#203B30] dark:text-[#78C5A3]">
                    <Users size={17} />
                  </div>
                </div>

                {/* Statistics */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {stats.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-[#E4ECE5] bg-[#FBFCFA] p-3 dark:border-[#294237] dark:bg-[#192C23]"
                    >
                      <item.icon
                        size={17}
                        className="text-[#287C61] dark:text-[#49A887]"
                      />

                      <p className="mt-2 text-xs text-[#66756D] dark:text-[#A2B3AA]">
                        {item.label}
                      </p>

                      <p className="mt-1 text-2xl font-semibold tracking-tight text-[#172A22] dark:text-[#EDF5EF]">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Activity chart */}
                <div className="mt-3 rounded-xl border border-[#E4ECE5] bg-[#FBFCFA] p-3 dark:border-[#294237] dark:bg-[#192C23] sm:p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#172A22] dark:text-[#EDF5EF]">
                      Hospital activity
                    </span>

                    <span className="text-[10px] font-medium text-[#287C61] dark:text-[#78C5A3]">
                      This month
                    </span>
                  </div>

                  <div className="mt-3 flex h-9 items-end gap-2">
                    {[35, 55, 42, 75, 58, 90, 65, 78, 50, 85, 68, 100].map(
                      (v, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t-sm bg-[#49A887]"
                          style={{
                            height: `${v}%`,
                            opacity: 0.5 + i * 0.04,
                          }}
                        />
                      ),
                    )}
                  </div>
                </div>

                {/* Security indicator */}
                <div className="mt-4 flex items-center gap-2 text-[11px] text-[#66756D] dark:text-[#A2B3AA]">
                  <ShieldCheck
                    size={15}
                    className="text-[#287C61] dark:text-[#49A887]"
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
