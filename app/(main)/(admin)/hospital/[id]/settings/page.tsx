"use client";

import { useParams, useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import {
  ArrowLeft,
  Building2,
  Check,
  Mail,
  MapPin,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from "lucide-react";

type Admin = {
  id: number;
  name: string;
  email: string;
  role: string;
};

type Hospital = {
  name: string;
  location: string;
  status: "Active" | "Inactive";
  admins: Admin[];
};

const initialHospitals: Record<string, Hospital> = {
  "1": {
    name: "Apollo Hospital",
    location: "Pune, Maharashtra",
    status: "Active",
    admins: [
      {
        id: 1,
        name: "Rahul Sharma",
        email: "rahul@apollo.com",
        role: "Hospital Admin",
      },
      {
        id: 2,
        name: "Priya Mehta",
        email: "priya@apollo.com",
        role: "Hospital Admin",
      },
      {
        id: 3,
        name: "Amit Verma",
        email: "amit@apollo.com",
        role: "Hospital Admin",
      },
    ],
  },
  "2": {
    name: "City Care Medical",
    location: "Mumbai, Maharashtra",
    status: "Active",
    admins: [
      {
        id: 1,
        name: "Neha Kapoor",
        email: "neha@citycare.com",
        role: "Hospital Admin",
      },
      {
        id: 2,
        name: "Vikram Singh",
        email: "vikram@citycare.com",
        role: "Hospital Admin",
      },
    ],
  },
  "3": {
    name: "Sunrise Multispeciality",
    location: "Bangalore, Karnataka",
    status: "Active",
    admins: [],
  },
  "4": {
    name: "Green Valley Hospital",
    location: "Hyderabad, Telangana",
    status: "Active",
    admins: [],
  },
  "5": {
    name: "Lifeline Healthcare",
    location: "Delhi, India",
    status: "Active",
    admins: [],
  },
};

export default function HospitalSettingsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-background p-8 text-foreground">
          Loading hospital settings...
        </main>
      }
    >
      <HospitalSettingsContent />
    </Suspense>
  );
}

function HospitalSettingsContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const hospital = initialHospitals[params.id];

  const [hospitalName, setHospitalName] = useState(hospital?.name ?? "");
  const [location, setLocation] = useState(hospital?.location ?? "");
  const [admins, setAdmins] = useState<Admin[]>(hospital?.admins ?? []);

  const [showAddModal, setShowAddModal] = useState(false);
  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");

  const [saved, setSaved] = useState(false);

  const inputClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-[#39875C] focus:ring-4 focus:ring-[#39875C]/10";

  if (!hospital) {
    return (
      <main className="min-h-screen bg-background p-6 text-foreground">
        <button
          onClick={() => router.push("/dashboard")}
          className="flex items-center gap-2 text-sm text-muted hover:text-foreground"
        >
          <ArrowLeft size={16} />
          All hospitals
        </button>
        <p className="mt-10 font-semibold">Hospital not found.</p>
      </main>
    );
  }

  function saveHospital(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function addAdmin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!adminName.trim() || !adminEmail.trim()) return;

    setAdmins((current) => [
      ...current,
      {
        id: Date.now(),
        name: adminName.trim(),
        email: adminEmail.trim(),
        role: "Hospital Admin",
      },
    ]);

    setAdminName("");
    setAdminEmail("");
    setShowAddModal(false);
  }

  function removeAdmin(id: number) {
    setAdmins((current) => current.filter((admin) => admin.id !== id));
  }

  return (
    <main className="min-h-screen bg-background px-4 pb-12 pt-8 text-foreground sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Back navigation */}
        <button
          onClick={() => router.push(`/hospital/${params.id}`)}
          className="mb-7 flex items-center gap-2 text-sm font-medium text-muted transition hover:text-foreground"
        >
          <ArrowLeft size={17} />
          {hospitalName}
        </button>

        {/* Heading */}
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#39875C]">
            <Building2 size={15} />
            Hospital management
          </div>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Settings
          </h1>

          <p className="mt-2 text-sm text-muted">
            Manage hospital information and administrator access.
          </p>
        </div>

        {/* Hospital information */}
        <section className="mt-9">
          <div className="mb-5">
            <h2 className="text-lg font-semibold">Hospital information</h2>
            <p className="mt-1 text-sm text-muted">
              Update the basic details of this hospital.
            </p>
          </div>

          <form
            onSubmit={saveHospital}
            className="rounded-2xl border border-border bg-surface p-5 sm:p-6"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="hospital-name"
                  className="mb-2 block text-sm font-medium"
                >
                  Hospital name
                </label>
                <input
                  id="hospital-name"
                  required
                  value={hospitalName}
                  onChange={(e) => setHospitalName(e.target.value)}
                  className={inputClass}
                  placeholder="Hospital name"
                />
              </div>

              <div>
                <label
                  htmlFor="hospital-location"
                  className="mb-2 block text-sm font-medium"
                >
                  Hospital address
                </label>
                <input
                  id="hospital-location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={inputClass}
                  placeholder="City, State"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <div>
                <p className="text-sm font-medium">Hospital status</p>
                <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#39875C]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#39875C]" />
                  {hospital.status}
                </span>
              </div>

              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl bg-[#26734D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D603F]"
              >
                <Check size={16} />
                {saved ? "Saved" : "Save changes"}
              </button>
            </div>
          </form>
        </section>

        {/* Administrator management */}
        <section className="mt-10">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold">Administrators</h2>
              <p className="mt-1 text-sm text-muted">
                Manage users who can access this hospital.
              </p>
            </div>

            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#26734D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D603F]"
            >
              <Plus size={17} />
              Add administrator
            </button>
          </div>

          <div className="mb-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">Total administrators</span>
                <Users size={18} className="text-[#39875C]" />
              </div>
              <p className="mt-2 text-2xl font-semibold tabular-nums">
                {admins.length}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">Access type</span>
                <ShieldCheck size={18} className="text-[#39875C]" />
              </div>
              <p className="mt-2 text-lg font-semibold">Hospital Admin</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            {admins.length > 0 ? (
              <div className="divide-y divide-border">
                {admins.map((admin) => (
                  <div
                    key={admin.id}
                    className="flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#39875C]/10 text-sm font-semibold text-[#39875C]">
                        {admin.name.charAt(0).toUpperCase()}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {admin.name}
                        </p>
                        <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-muted">
                          <Mail size={12} />
                          {admin.email}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <span className="flex items-center gap-1.5 rounded-full bg-[#39875C]/10 px-2.5 py-1 text-[10px] font-semibold text-[#39875C]">
                        <ShieldCheck size={12} />
                        {admin.role}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeAdmin(admin.id)}
                        className="rounded-lg p-2 text-muted transition hover:bg-red-500/10 hover:text-red-500"
                        aria-label={`Remove ${admin.name}`}
                        title="Remove administrator"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="px-5 py-14 text-center">
                <Users size={28} className="mx-auto text-muted" />
                <p className="mt-3 text-sm font-semibold">
                  No administrators yet
                </p>
                <p className="mt-1 text-xs text-muted">
                  Add an administrator to give someone access to this hospital.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Add administrator modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setShowAddModal(false);
          }}
        >
          <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-2xl">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold">Add administrator</h2>
                <p className="mt-1 text-sm text-muted">
                  Add an admin to {hospitalName}.
                </p>
              </div>

              <button
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-2 text-muted transition hover:bg-background hover:text-foreground"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={addAdmin} className="space-y-5">
              <div>
                <label
                  htmlFor="admin-name"
                  className="mb-2 block text-sm font-medium"
                >
                  Full name
                </label>
                <input
                  id="admin-name"
                  required
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  placeholder="Enter administrator name"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-2 block text-sm font-medium"
                >
                  Email address
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="admin@hospital.com"
                  className={inputClass}
                />
              </div>

              <div className="rounded-xl bg-background p-3">
                <p className="text-xs text-muted">Assigned role</p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold">
                  <ShieldCheck size={15} className="text-[#39875C]" />
                  Hospital Admin
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 rounded-xl border border-border px-4 py-3 text-sm font-semibold transition hover:bg-background"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#26734D] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1D603F]"
                >
                  <Plus size={16} />
                  Add admin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
