"use client";

import { Suspense } from "react";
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
} from "lucide-react";

type Hospital = {
  id: string;
  name: string;
  location: string;
  status: "Active" | "Inactive";
  admins: number;
  records: number;
};

const hospitals: Record<string, Hospital> = {
  "1": {
    id: "1",
    name: "Apollo Hospital",
    location: "Pune, Maharashtra",
    status: "Active",
    admins: 8,
    records: 1240,
  },
  "2": {
    id: "2",
    name: "City Care Medical",
    location: "Mumbai, Maharashtra",
    status: "Active",
    admins: 5,
    records: 986,
  },
  "3": {
    id: "3",
    name: "Sunrise Multispeciality",
    location: "Bangalore, Karnataka",
    status: "Active",
    admins: 6,
    records: 842,
  },
  "4": {
    id: "4",
    name: "Green Valley Hospital",
    location: "Hyderabad, Telangana",
    status: "Active",
    admins: 4,
    records: 654,
  },
  "5": {
    id: "5",
    name: "Lifeline Healthcare",
    location: "Delhi, India",
    status: "Active",
    admins: 3,
    records: 512,
  },
};

export default function HospitalPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-background p-8 text-foreground">
          Loading hospital...
        </main>
      }
    >
      <HospitalPageContent />
    </Suspense>
  );
}

function HospitalPageContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const hospital = hospitals[params.id];

  const today = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date());

  if (!hospital) {
    return (
      <main className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <button
            onClick={() => router.push("/dashboard")}
            className="flex items-center gap-2 text-sm text-muted transition hover:text-foreground"
          >
            <ArrowLeft size={17} />
            All hospitals
          </button>

          <p className="mt-10 text-lg font-semibold">Hospital not found.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-4 pb-12 pt-8 text-foreground sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <button
          onClick={() => router.push("/dashboard")}
          className="mb-7 flex items-center gap-2 text-sm font-medium text-muted transition hover:text-foreground"
        >
          <ArrowLeft size={17} />
          All hospitals
        </button>

        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#39875C]">
              <Building2 size={15} />
              Hospital overview
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {hospital.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted">
              <span className="flex items-center gap-1.5">
                <MapPin size={15} />
                {hospital.location}
              </span>

              <span className="flex items-center gap-1.5">
                <CalendarDays size={15} />
                {today}
              </span>
            </div>
          </div>

          <span className="flex w-fit items-center gap-2 rounded-full bg-[#39875C]/10 px-3 py-1.5 text-xs font-semibold text-[#39875C]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#39875C]" />
            {hospital.status}
          </span>
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">Total records</span>
              <FileText size={19} className="text-[#39875C]" />
            </div>

            <p className="mt-3 text-3xl font-semibold tabular-nums">
              {hospital.records.toLocaleString("en-IN")}
            </p>

            <p className="mt-1 text-xs text-muted">Patient records</p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">Administrators</span>
              <Users size={19} className="text-[#39875C]" />
            </div>

            <p className="mt-3 text-3xl font-semibold tabular-nums">
              {hospital.admins}
            </p>

            <p className="mt-1 text-xs text-muted">Hospital administrators</p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">Today's date</span>
              <CalendarDays size={19} className="text-[#39875C]" />
            </div>

            <p className="mt-3 text-xl font-semibold">{today}</p>

            <p className="mt-1 text-xs text-muted">Current date</p>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-5">
            <h2 className="text-lg font-semibold">Hospital management</h2>

            <p className="mt-1 text-sm text-muted">
              Manage patient records and hospital settings.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <button
              onClick={() => router.push(`/hospital/${hospital.id}/records`)}
              className="group rounded-2xl border border-border bg-surface p-6 text-left transition duration-200 hover:-translate-y-1 hover:border-[#39875C]/40 hover:shadow-xl hover:shadow-[#1C3026]/[0.06]"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#39875C]/10 text-[#39875C]">
                  <FileText size={23} />
                </div>

                <ArrowRight
                  size={19}
                  className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-[#39875C]"
                />
              </div>

              <h3 className="mt-6 text-lg font-semibold">Patient records</h3>

              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                View, add and manage patient registrations, invoices and
                referral details.
              </p>

              <div className="mt-6 border-t border-border pt-4">
                <span className="text-sm font-semibold text-[#39875C]">
                  {hospital.records.toLocaleString("en-IN")} records
                </span>
              </div>
            </button>

            <button
              onClick={() => router.push(`/hospital/${hospital.id}/settings`)}
              className="group rounded-2xl border border-border bg-surface p-6 text-left transition duration-200 hover:-translate-y-1 hover:border-[#39875C]/40 hover:shadow-xl hover:shadow-[#1C3026]/[0.06]"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#39875C]/10 text-[#39875C]">
                  <Settings size={23} />
                </div>

                <ArrowRight
                  size={19}
                  className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-[#39875C]"
                />
              </div>

              <h3 className="mt-6 text-lg font-semibold">Hospital settings</h3>

              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                Manage hospital information, administrators and access
                permissions.
              </p>

              <div className="mt-6 border-t border-border pt-4">
                <span className="text-sm font-semibold text-[#39875C]">
                  {hospital.admins} administrators
                </span>
              </div>
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
