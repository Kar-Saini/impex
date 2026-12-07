"use client";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Building2,
  CalendarDays,
  ClipboardList,
  Clock3,
  FileText,
  Hospital,
  Plus,
  ShieldCheck,
  Users,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";

const stats = [
  {
    label: "Total hospitals",
    value: "24",
    icon: Building2,
  },
  {
    label: "Total patients",
    value: "12,840",
    icon: Users,
  },
  {
    label: "Hospital admins",
    value: "48",
    icon: ShieldCheck,
  },
  {
    label: "Total records",
    value: "36,291",
    icon: ClipboardList,
  },
];

const records = [
  {
    id: "REC-2026-0842",
    patient: "Rahul Sharma",
    hospital: "Apollo Hospital",
    type: "Consultation",
    date: "07 Dec 2026",
    status: "Completed",
  },
  {
    id: "REC-2026-0841",
    patient: "Priya Mehta",
    hospital: "City Care Medical",
    type: "Lab report",
    date: "07 Dec 2026",
    status: "Pending",
  },
  {
    id: "REC-2026-0840",
    patient: "Amit Verma",
    hospital: "Sunrise Multispeciality",
    type: "Prescription",
    date: "06 Dec 2026",
    status: "Completed",
  },
  {
    id: "REC-2026-0839",
    patient: "Neha Kapoor",
    hospital: "Apollo Hospital",
    type: "Discharge",
    date: "06 Dec 2026",
    status: "Completed",
  },
];

const hospitals = [
  {
    name: "Apollo Hospital",
    location: "Pune, Maharashtra",
    admins: 4,
    patients: "2,840",
    status: "Active",
    initials: "AH",
  },
  {
    name: "City Care Medical",
    location: "Mumbai, Maharashtra",
    admins: 3,
    patients: "1,920",
    status: "Active",
    initials: "CC",
  },
  {
    name: "Sunrise Multispeciality",
    location: "Bangalore, Karnataka",
    admins: 5,
    patients: "3,120",
    status: "Active",
    initials: "SM",
  },
  {
    name: "Green Valley Hospital",
    location: "Hyderabad, Telangana",
    admins: 2,
    patients: "1,450",
    status: "Inactive",
    initials: "GV",
  },
];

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

export default function SuperAdminPage() {
  const [date, setDate] = useState<null | string>(null);
  useEffect(() => {
    const getDate = () => {
      const currDdate = new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
      setDate(currDdate);
    };
    getDate();
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-7 lg:px-8">
        {/* Header */}
        <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-muted">
              <span>IMPEX</span>
              <span>/</span>
              <span className="underline">SUPER ADMIN</span>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Dashboard
            </h1>

            <p className="mt-2 text-sm text-muted">
              Monitor and manage healthcare network.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-xs text-muted sm:flex">
              <CalendarDays size={15} />
              {date ? "" : date}
            </div>

            <Link
              href="/super-admin/hospitals"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#176B55] px-4 text-sm font-medium text-white transition hover:bg-[#125642]"
            >
              <Plus size={16} />
              Add hospital
            </Link>
          </div>
        </div>

        {/* Welcome banner */}
        <section className="relative mb-7 overflow-hidden rounded-2xl bg-[#102F2A] px-6 py-6 text-white sm:px-8">
          <div className="absolute -right-16 -top-32 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-5 -top-20 h-52 w-52 rounded-full border border-white/10" />
          <div className="absolute -bottom-28 right-1/3 h-56 w-56 rounded-full bg-[#176B55]/30 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-medium text-white/65">
                <Activity size={14} />
                Platform status
                <span className="h-1.5 w-1.5 rounded-full bg-[#49A887]" />
                Operational
              </div>

              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Your healthcare network at a glance.
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-white/65">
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
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-surface p-5 transition hover:shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F1EB] text-[#176B55] dark:bg-[#1C382D] dark:text-[#49A887]">
                    <Icon size={19} />
                  </div>

                  <p className="mt-5 text-2xl font-semibold tracking-tight tabular-nums">
                    {stat.value}
                  </p>

                  <p className="mt-1 text-xs text-muted">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Records and hospitals */}
        <div className="grid gap-6 xl:grid-cols-[1.55fr_1fr]">
          {/* Recent records */}
          <section className="min-w-0 overflow-hidden rounded-xl border border-border bg-surface">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <h2 className="text-sm font-semibold">Recent records</h2>
                <p className="mt-1 text-xs text-muted">
                  Latest records across the platform
                </p>
              </div>

              <Link
                href="/super-admin/records"
                className="flex items-center gap-1 text-xs font-medium text-[#176B55] hover:underline dark:text-[#49A887]"
              >
                View all
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border bg-background/70">
                    <th className="whitespace-nowrap px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-muted">
                      Record
                    </th>
                    <th className="whitespace-nowrap px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-muted">
                      Patient
                    </th>
                    <th className="whitespace-nowrap px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-muted">
                      Type
                    </th>
                    <th className="whitespace-nowrap px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-muted">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border">
                  {records.map((record) => (
                    <tr
                      key={record.id}
                      className="transition hover:bg-background/70"
                    >
                      <td className="whitespace-nowrap px-5 py-4">
                        <p className="text-xs font-medium">{record.id}</p>
                        <p className="mt-1 text-[10px] text-muted">
                          {record.date}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4">
                        <p className="text-xs font-medium">{record.patient}</p>
                        <p className="mt-1 text-[10px] text-muted">
                          {record.hospital}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-xs text-muted">
                        {record.type}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${
                            record.status === "Completed"
                              ? "bg-[#E8F1EB] text-[#176B55] dark:bg-[#1C382D] dark:text-[#75CBA7]"
                              : "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                          }`}
                        >
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border-t border-border px-5 py-3">
              <Link
                href="/super-admin/records"
                className="flex items-center justify-center gap-1 text-xs font-medium text-[#176B55] hover:underline dark:text-[#49A887]"
              >
                Explore all records
                <ArrowRight size={13} />
              </Link>
            </div>
          </section>

          {/* Hospitals */}
          <section className="rounded-xl border border-border bg-surface">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <h2 className="text-sm font-semibold">Hospitals</h2>
                <p className="mt-1 text-xs text-muted">
                  Registered healthcare facilities
                </p>
              </div>

              <Link
                href="/super-admin/hospitals"
                className="flex items-center gap-1 text-xs font-medium text-[#176B55] hover:underline dark:text-[#49A887]"
              >
                View all
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="divide-y divide-border">
              {hospitals.map((hospital) => (
                <div
                  key={hospital.name}
                  className="flex items-center justify-between gap-3 px-5 py-4 transition hover:bg-background/70"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F1EB] text-xs font-semibold text-[#176B55] dark:bg-[#1C382D] dark:text-[#49A887]">
                      {hospital.initials}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium">
                        {hospital.name}
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-[10px] text-muted">
                        <Hospital size={11} />
                        {hospital.location}
                      </p>
                      <p className="mt-1 text-[10px] text-muted">
                        {hospital.admins} admins · {hospital.patients} patients
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium ${
                      hospital.status === "Active"
                        ? "bg-[#E8F1EB] text-[#176B55] dark:bg-[#1C382D] dark:text-[#75CBA7]"
                        : "bg-background text-muted"
                    }`}
                  >
                    {hospital.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-border px-5 py-3">
              <Link
                href="/super-admin/hospitals"
                className="flex items-center justify-center gap-1 text-xs font-medium text-[#176B55] hover:underline dark:text-[#49A887]"
              >
                Manage hospitals
                <ArrowRight size={13} />
              </Link>
            </div>
          </section>
        </div>

        {/* Management section */}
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
                  className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4 transition hover:border-[#176B55]/40 hover:shadow-sm dark:hover:border-[#49A887]/40"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E8F1EB] text-[#176B55] transition group-hover:bg-[#176B55] group-hover:text-white dark:bg-[#1C382D] dark:text-[#49A887] dark:group-hover:bg-[#287C61]">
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
                    className="shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-[#176B55] dark:group-hover:text-[#49A887]"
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
