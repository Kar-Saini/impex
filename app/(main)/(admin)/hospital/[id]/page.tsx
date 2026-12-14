"use client";

import { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  FileText,
  MapPin,
  Settings,
  Users,
  Activity,
  Hospital,
} from "lucide-react";

type HospitalData = {
  id: string;
  name: string;
  location: string;
  status: "Active" | "Inactive";
  admins: number;
  records: number;
  patients: number;
  createdAt: string;
};

const hospitals: Record<string, HospitalData> = {
  "HSP-001": {
    id: "HSP-001",
    name: "Apollo Hospital",
    location: "Pune, Maharashtra",
    status: "Active",
    admins: 3,
    records: 1240,
    patients: 480,
    createdAt: "2026-09-12",
  },
  "HSP-002": {
    id: "HSP-002",
    name: "City Care Medical",
    location: "Mumbai, Maharashtra",
    status: "Active",
    admins: 2,
    records: 860,
    patients: 320,
    createdAt: "2026-09-18",
  },
  "HSP-003": {
    id: "HSP-003",
    name: "Sunrise Multispeciality",
    location: "Bangalore, Karnataka",
    status: "Active",
    admins: 2,
    records: 720,
    patients: 280,
    createdAt: "2026-10-02",
  },
  "HSP-004": {
    id: "HSP-004",
    name: "Green Valley Hospital",
    location: "Hyderabad, Telangana",
    status: "Active",
    admins: 1,
    records: 540,
    patients: 190,
    createdAt: "2026-10-15",
  },
  "HSP-005": {
    id: "HSP-005",
    name: "Lifeline Healthcare",
    location: "Delhi, India",
    status: "Inactive",
    admins: 1,
    records: 310,
    patients: 120,
    createdAt: "2026-10-22",
  },
};

function formatDate(value: string) {
  return new Date(value + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function HospitalPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const hospital = useMemo(() => hospitals[params.id], [params.id]);

  const today = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date());

  if (!hospital) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 lg:px-10">
          <button
            onClick={() => router.push("/super-admin/hospitals")}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-[#176B55] dark:hover:text-[#49A887]"
          >
            <ArrowLeft size={16} />
            All hospitals
          </button>

          <div className="mt-10 rounded-2xl border border-border bg-surface px-5 py-16 text-center">
            <Building2 size={28} className="mx-auto mb-3 text-muted" />
            <h2 className="text-lg font-bold">Hospital not found</h2>
            <p className="mt-1 text-sm text-muted">
              {"The hospital you're looking for doesn't exist."}
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 lg:px-10">
        {/* Back navigation */}
        <button
          onClick={() => router.push("/super-admin/hospitals")}
          className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-[#176B55] dark:hover:text-[#49A887]"
        >
          <ArrowLeft size={16} />
          All hospitals
        </button>

        {/* Hospital header */}
        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div>
            <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#176B55] dark:text-[#49A887]">
              <Building2 size={15} />
              Hospital overview
            </p>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {hospital.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
              <span className="flex items-center gap-1.5">
                <MapPin size={15} />
                {hospital.location}
              </span>

              <span className="flex items-center gap-1.5">
                <CalendarDays size={15} />
                Added {formatDate(hospital.createdAt)}
              </span>

              <span className="font-mono text-xs">{hospital.id}</span>
            </div>
          </div>

          <span
            className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
              hospital.status === "Active"
                ? "bg-[#E8F1EB] text-[#176B55] dark:bg-[#203B30] dark:text-[#70C5A2]"
                : "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                hospital.status === "Active" ? "bg-[#26966D]" : "bg-gray-400"
              }`}
            />
            {hospital.status}
          </span>
        </section>

        {/* Statistics */}
        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Total patients",
              value: hospital.patients.toLocaleString("en-IN"),
              icon: Users,
              description: "Registered patients",
            },
            {
              label: "Medical records",
              value: hospital.records.toLocaleString("en-IN"),
              icon: FileText,
              description: "Patient records",
            },
            {
              label: "Administrators",
              value: hospital.admins,
              icon: Activity,
              description: "Assigned administrators",
            },
            {
              label: "Hospital status",
              value: hospital.status,
              icon: Building2,
              description: "Current platform status",
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-surface p-5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted">
                      {stat.label}
                    </p>
                    <p className="mt-3 text-2xl font-bold tracking-tight">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {stat.description}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#E8F1EB] p-3 text-[#176B55] dark:bg-[#203B30] dark:text-[#49A887]">
                    <Icon size={20} />
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* Management */}
        <section className="mt-10">
          <div className="mb-5">
            <h2 className="text-base font-bold">Hospital management</h2>
            <p className="mt-1 text-sm text-muted">
              Manage hospital records, administrators and configuration.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Records */}
            <button
              onClick={() => router.push(`/hospital/${hospital.id}/records`)}
              className="group rounded-2xl border border-border bg-surface p-5 text-left transition hover:border-[#A8C8B5] hover:shadow-md dark:hover:border-[#426B58]"
            >
              <div className="flex items-start justify-between">
                <div className="rounded-xl bg-[#E8F1EB] p-3 text-[#176B55] dark:bg-[#203B30] dark:text-[#49A887]">
                  <FileText size={22} />
                </div>

                <ArrowRight
                  size={18}
                  className="text-muted transition group-hover:translate-x-1 group-hover:text-[#176B55] dark:group-hover:text-[#49A887]"
                />
              </div>

              <h3 className="mt-5 text-base font-bold">Patient records</h3>

              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                View and manage patient registrations, medical records and
                related documents.
              </p>

              <div className="mt-5 border-t border-border pt-4">
                <span className="text-sm font-semibold text-[#176B55] dark:text-[#49A887]">
                  {hospital.records.toLocaleString("en-IN")} records
                </span>
              </div>
            </button>

            {/* Settings */}
            <button
              onClick={() => router.push(`/hospital/${hospital.id}/settings`)}
              className="group rounded-2xl border border-border bg-surface p-5 text-left transition hover:border-[#A8C8B5] hover:shadow-md dark:hover:border-[#426B58]"
            >
              <div className="flex items-start justify-between">
                <div className="rounded-xl bg-[#E8F1EB] p-3 text-[#176B55] dark:bg-[#203B30] dark:text-[#49A887]">
                  <Settings size={22} />
                </div>

                <ArrowRight
                  size={18}
                  className="text-muted transition group-hover:translate-x-1 group-hover:text-[#176B55] dark:group-hover:text-[#49A887]"
                />
              </div>

              <h3 className="mt-5 text-base font-bold">Hospital settings</h3>

              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                Manage hospital information, administrators and access
                permissions.
              </p>

              <div className="mt-5 border-t border-border pt-4">
                <span className="text-sm font-semibold text-[#176B55] dark:text-[#49A887]">
                  {hospital.admins} administrators
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* Footer note */}
        <div className="mt-6 flex items-start gap-2 rounded-xl border border-border bg-surface p-4 text-xs leading-relaxed text-muted">
          <Hospital size={15} className="mt-0.5 shrink-0" />
          <p>
            Demonstration data only. Hospital details and statistics must
            eventually be retrieved through authenticated, server-side
            hospital-scoped queries.
          </p>
        </div>
      </div>
    </main>
  );
}
