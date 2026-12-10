import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Building2,
  CalendarDays,
  ClipboardList,
  FileText,
  Hospital,
  Plus,
  ShieldCheck,
  Users,
} from "lucide-react";

import { getSuperAdminDashboardData } from "@/app/actions/super-admin/dashboard/getDashboardData";

function formatNumber(value: number) {
  return value.toLocaleString("en-IN");
}

function formatDate(date: Date | string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatStatus(status: string) {
  return status
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function StatusBadge({ status }: { status: string }) {
  const normalizedStatus = status.toUpperCase();

  const styles =
    normalizedStatus.includes("COMPLETED") || normalizedStatus === "ACTIVE"
      ? "bg-success-soft text-success"
      : normalizedStatus.includes("PENDING")
        ? "bg-warning-soft text-warning"
        : "bg-background text-muted";

  return (
    <span
      className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium ${styles}`}
    >
      {formatStatus(status)}
    </span>
  );
}

const managementLinks = [
  {
    title: "Hospitals",
    description: "Manage registered hospitals",
    href: "/super-admin/hospitals",
    icon: Building2,
  },
  {
    title: "Patients",
    description: "View patient directory",
    href: "/super-admin/patients",
    icon: Users,
  },
  {
    title: "Administrators",
    description: "Manage hospital admins",
    href: "/super-admin/admins",
    icon: ShieldCheck,
  },
  {
    title: "Activity logs",
    description: "Review platform activities",
    href: "/super-admin/logs",
    icon: Activity,
  },
  {
    title: "Medical records",
    description: "Explore platform records",
    href: "/super-admin/records",
    icon: FileText,
  },
];

export default async function SuperAdminPage() {
  const { stats, recentRecords, hospitals } =
    await getSuperAdminDashboardData();

  const statCards = [
    {
      label: "Total hospitals",
      value: stats.totalHospitals,
      icon: Building2,
    },
    {
      label: "Total patients",
      value: stats.totalPatients,
      icon: Users,
    },
    {
      label: "Hospital admins",
      value: stats.totalAdmins,
      icon: ShieldCheck,
    },
    {
      label: "Total records",
      value: stats.totalRecords,
      icon: ClipboardList,
    },
  ];

  const currentDate = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-7 lg:px-8">
        {/* Header */}
        <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Dashboard
            </h1>

            <p className="mt-2 text-sm text-muted">
              Monitor and manage your healthcare network.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-xs text-muted sm:flex">
              <CalendarDays size={15} />
              {currentDate}
            </div>
          </div>
        </div>

        {/* Welcome banner */}
        <section className="relative mb-7 overflow-hidden rounded-2xl bg-primary px-6 py-6 text-primary-foreground sm:px-8">
          <div className="absolute -right-16 -top-32 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-5 -top-20 h-52 w-52 rounded-full border border-white/10" />
          <div className="absolute -bottom-28 right-1/3 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-medium text-primary-foreground/70">
                <Activity size={14} />
                Platform status
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Operational
              </div>

              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Your healthcare network at a glance.
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-primary-foreground/70">
                Manage hospitals, administrators and platform-wide operations
                from one central workspace.
              </p>
            </div>

            <Link
              href="/super-admin/hospitals"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-white/20 bg-white/10 px-4 text-sm font-medium text-white transition hover:bg-white/15 sm:self-center"
            >
              Manage hospitals
              <ArrowRight size={15} />
            </Link>
          </div>
        </section>

        {/* Statistics */}
        <section className="mb-8">
          <div className="mb-4">
            <h2 className="text-sm font-semibold">Platform statistics</h2>
            <p className="mt-1 text-xs text-muted">
              Overview across all registered hospitals
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statCards.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-surface p-5 transition hover:shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-primary">
                    <Icon size={19} />
                  </div>

                  <p className="mt-5 text-2xl font-semibold tracking-tight tabular-nums">
                    {formatNumber(stat.value)}
                  </p>

                  <p className="mt-1 text-xs text-muted">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Recent records and hospitals */}

        <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
          {/* Recent records */}
          <section className="min-w-0 rounded-xl border border-border bg-surface">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <h2 className="text-sm font-semibold">Recent records</h2>
                <p className="mt-1 text-xs text-muted">
                  Latest activity across your healthcare network
                </p>
              </div>

              <Link
                href="/super-admin/records"
                className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                View all <ArrowRight size={14} />
              </Link>
            </div>

            <div className="divide-y divide-border">
              {recentRecords.length > 0 ? (
                recentRecords.map((record) => (
                  <div
                    key={record.id}
                    className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-background/60"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-primary">
                        <FileText size={16} />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold">
                          {record.patient.name}
                        </p>

                        <p className="mt-1 truncate text-[11px] text-muted">
                          {record.description} · {record.hospital.name}
                        </p>

                        <p className="mt-1 text-[10px] text-subtle">
                          {record.registrationNumber} ·{" "}
                          {formatDate(record.recordDate)}
                        </p>
                      </div>
                    </div>

                    <StatusBadge status={record.status} />
                  </div>
                ))
              ) : (
                <div className="px-5 py-12 text-center">
                  <FileText className="mx-auto mb-3 text-muted" size={24} />
                  <p className="text-xs font-medium">No records yet</p>
                  <p className="mt-1 text-[11px] text-muted">
                    Records will appear here as hospitals add them.
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Hospitals */}
          <section className="rounded-xl border border-border bg-surface">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <h2 className="text-sm font-semibold">Hospitals</h2>
                <p className="mt-1 text-xs text-muted">
                  Your registered healthcare facilities
                </p>
              </div>

              <Link
                href="/super-admin/hospitals"
                className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                View all <ArrowRight size={14} />
              </Link>
            </div>

            <div className="divide-y divide-border">
              {hospitals.length > 0 ? (
                hospitals.map((hospital) => {
                  const initials = hospital.name
                    .split(" ")
                    .slice(0, 2)
                    .map((word) => word[0])
                    .join("")
                    .toUpperCase();

                  const location = [hospital.city, hospital.state]
                    .filter(Boolean)
                    .join(", ");

                  return (
                    <Link
                      key={hospital.id}
                      href={`/super-admin/hospitals/${hospital.id}`}
                      className="flex items-center justify-between gap-3 px-5 py-4 transition hover:bg-background/60"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-xs font-semibold text-primary">
                          {initials}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold">
                            {hospital.name}
                          </p>

                          <p className="mt-1 truncate text-[10px] text-muted">
                            {location || "Location not provided"}
                          </p>

                          <p className="mt-1 text-[10px] text-muted">
                            {hospital._count.admins} admins ·{" "}
                            {formatNumber(hospital._count.patients)} patients
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <StatusBadge status={hospital.status} />
                      </div>
                    </Link>
                  );
                })
              ) : (
                <div className="px-5 py-12 text-center">
                  <Building2 className="mx-auto mb-3 text-muted" size={24} />
                  <p className="text-xs font-medium">No hospitals yet</p>
                  <p className="mt-1 text-[11px] text-muted">
                    Add your first hospital to get started.
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Platform management */}
        <section className="mt-8">
          <div className="mb-4">
            <h2 className="text-sm font-semibold">Platform management</h2>
            <p className="mt-1 text-xs text-muted">
              Access and manage different areas of your platform
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {managementLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4 transition hover:border-primary/40 hover:shadow-sm"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[10px] leading-4 text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    size={14}
                    className="shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-primary"
                  />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-9 flex flex-col justify-between gap-2 border-t border-border py-5 text-[11px] text-muted sm:flex-row">
          <span>IMPEX Platform Administration</span>
          <span>Healthcare management, simplified.</span>
        </footer>
      </div>
    </main>
  );
}
