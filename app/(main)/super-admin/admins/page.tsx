"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  X,
  Mail,
  Building2,
  UserRound,
} from "lucide-react";
import Link from "next/link";

type Admin = {
  id: string;
  name: string;
  email: string;
  status: "Active" | "Inactive";
  joined: string;
};

type Hospital = {
  id: string;
  name: string;
  location: string;
  admins: Admin[];
};

const initialHospitals: Hospital[] = [
  {
    id: "H001",
    name: "Apollo Hospital",
    location: "Pune, Maharashtra",
    admins: [
      {
        id: "A001",
        name: "Rahul Sharma",
        email: "rahul@apollo.example",
        status: "Active",
        joined: "12 Jan 2026",
      },
      {
        id: "A002",
        name: "Priya Mehta",
        email: "priya@apollo.example",
        status: "Active",
        joined: "18 Feb 2026",
      },
      {
        id: "A003",
        name: "Aman Desai",
        email: "aman@apollo.example",
        status: "Active",
        joined: "04 Mar 2026",
      },
      {
        id: "A004",
        name: "Sneha Kulkarni",
        email: "sneha@apollo.example",
        status: "Inactive",
        joined: "22 Mar 2026",
      },
    ],
  },
  {
    id: "H002",
    name: "City Care Medical",
    location: "Mumbai, Maharashtra",
    admins: [
      {
        id: "A005",
        name: "Amit Kumar",
        email: "amit@citycare.example",
        status: "Active",
        joined: "15 Feb 2026",
      },
      {
        id: "A006",
        name: "Neha Kapoor",
        email: "neha@citycare.example",
        status: "Active",
        joined: "20 Apr 2026",
      },
      {
        id: "A007",
        name: "Vikram Shah",
        email: "vikram@citycare.example",
        status: "Active",
        joined: "02 May 2026",
      },
    ],
  },
  {
    id: "H003",
    name: "Sunrise Multispeciality",
    location: "Bangalore, Karnataka",
    admins: [
      {
        id: "A008",
        name: "Arjun Rao",
        email: "arjun@sunrise.example",
        status: "Active",
        joined: "08 Jun 2026",
      },
      {
        id: "A009",
        name: "Meera Nair",
        email: "meera@sunrise.example",
        status: "Active",
        joined: "12 Jun 2026",
      },
    ],
  },
  {
    id: "H004",
    name: "Green Valley Hospital",
    location: "Hyderabad, Telangana",
    admins: [
      {
        id: "A010",
        name: "Karan Reddy",
        email: "karan@greenvalley.example",
        status: "Inactive",
        joined: "19 Jul 2026",
      },
      {
        id: "A011",
        name: "Divya Rao",
        email: "divya@greenvalley.example",
        status: "Active",
        joined: "25 Jul 2026",
      },
    ],
  },
];

export default function AdminsPage() {
  const [hospitals, setHospitals] = useState(initialHospitals);
  const [search, setSearch] = useState("");
  const [hospitalFilter, setHospitalFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [expanded, setExpanded] = useState<string[]>([
    "H001",
    "H002",
    "H003",
    "H004",
  ]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedHospital, setSelectedHospital] = useState("");
  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<{
    hospitalId: string;
    adminId: string;
    name: string;
  } | null>(null);

  const allAdmins = hospitals.flatMap((hospital) =>
    hospital.admins.map((admin) => ({
      ...admin,
      hospitalId: hospital.id,
      hospitalName: hospital.name,
    })),
  );

  const totalAdmins = allAdmins.length;
  const activeAdmins = allAdmins.filter(
    (admin) => admin.status === "Active",
  ).length;
  const inactiveAdmins = totalAdmins - activeAdmins;
  const hospitalsWithAdmins = hospitals.filter(
    (hospital) => hospital.admins.length > 0,
  ).length;

  const filteredHospitals = useMemo(() => {
    return hospitals
      .filter(
        (hospital) =>
          hospitalFilter === "all" || hospital.id === hospitalFilter,
      )
      .map((hospital) => ({
        ...hospital,
        admins: hospital.admins.filter((admin) => {
          const matchesSearch =
            admin.name.toLowerCase().includes(search.toLowerCase()) ||
            admin.email.toLowerCase().includes(search.toLowerCase());

          const matchesStatus =
            statusFilter === "all" ||
            admin.status.toLowerCase() === statusFilter;

          return matchesSearch && matchesStatus;
        }),
      }))
      .filter((hospital) => hospital.admins.length > 0);
  }, [hospitals, hospitalFilter, search, statusFilter]);

  const toggleHospital = (id: string) => {
    setExpanded((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const openAddModal = (hospitalId = "") => {
    setSelectedHospital(hospitalId);
    setAdminName("");
    setAdminEmail("");
    setModalOpen(true);
  };

  const addAdmin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const emailExists = allAdmins.some(
      (admin) => admin.email.toLowerCase() === adminEmail.trim().toLowerCase(),
    );

    if (emailExists) {
      alert("An administrator with this email already exists.");
      return;
    }

    const newAdmin: Admin = {
      id: `A${Date.now()}`,
      name: adminName.trim(),
      email: adminEmail.trim(),
      status: "Active",
      joined: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    setHospitals((current) =>
      current.map((hospital) =>
        hospital.id === selectedHospital
          ? { ...hospital, admins: [...hospital.admins, newAdmin] }
          : hospital,
      ),
    );

    setExpanded((current) =>
      current.includes(selectedHospital)
        ? current
        : [...current, selectedHospital],
    );

    setModalOpen(false);
  };

  const deleteAdmin = () => {
    if (!deleteTarget) return;

    setHospitals((current) =>
      current.map((hospital) =>
        hospital.id === deleteTarget.hospitalId
          ? {
              ...hospital,
              admins: hospital.admins.filter(
                (admin) => admin.id !== deleteTarget.adminId,
              ),
            }
          : hospital,
      ),
    );

    setDeleteTarget(null);
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-7 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-muted">
              <Link href="/super-admin" className="hover:text-foreground">
                Platform
              </Link>
              <span>/</span>
              <span>Administrators</span>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Hospital administrators
            </h1>

            <p className="mt-2 text-sm text-muted">
              Manage administrator access across your hospital network.
            </p>
          </div>

          <button
            onClick={() => openAddModal()}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#176B55] px-4 text-sm font-medium text-white transition hover:bg-[#125642]"
          >
            <Plus size={16} />
            Add administrator
          </button>
        </div>

        {/* Statistics */}
        <section className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Total administrators", value: totalAdmins, icon: Users },
            {
              label: "Active administrators",
              value: activeAdmins,
              icon: ShieldCheck,
            },
            {
              label: "Inactive administrators",
              value: inactiveAdmins,
              icon: Activity,
            },
            {
              label: "Hospitals with admins",
              value: hospitalsWithAdmins,
              icon: Building2,
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F1EB] text-[#176B55] dark:bg-[#1C382D] dark:text-[#49A887]">
                  <Icon size={19} />
                </div>
                <p className="mt-4 text-2xl font-semibold tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted">{stat.label}</p>
              </div>
            );
          })}
        </section>

        {/* Filters */}
        <section className="mb-6 rounded-xl border border-border bg-surface p-4">
          <div className="grid gap-3 md:grid-cols-[1fr_220px_180px]">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by administrator name or email..."
                className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-[#176B55] focus:ring-2 focus:ring-[#176B55]/10"
              />
            </div>

            <select
              value={hospitalFilter}
              onChange={(e) => setHospitalFilter(e.target.value)}
              className="h-10 rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-[#176B55]"
            >
              <option value="all">All hospitals</option>
              {hospitals.map((hospital) => (
                <option key={hospital.id} value={hospital.id}>
                  {hospital.name}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-[#176B55]"
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </section>

        {/* Hospital groups */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold">
                Administrators by hospital
              </h2>
              <p className="mt-1 text-xs text-muted">
                Expand a hospital to manage its administrators.
              </p>
            </div>

            <span className="text-xs text-muted">
              {filteredHospitals.length} hospitals
            </span>
          </div>

          {filteredHospitals.length === 0 ? (
            <div className="rounded-xl border border-border bg-surface px-5 py-14 text-center">
              <Users size={26} className="mx-auto text-muted" />
              <p className="mt-3 text-sm font-medium">
                No administrators found
              </p>
              <p className="mt-1 text-xs text-muted">
                Try changing your search or filters.
              </p>
            </div>
          ) : (
            filteredHospitals.map((hospital) => {
              const isExpanded = expanded.includes(hospital.id);
              const totalHospitalAdmins =
                hospitals.find((item) => item.id === hospital.id)?.admins
                  .length ?? 0;

              return (
                <div
                  key={hospital.id}
                  className="overflow-hidden rounded-xl border border-border bg-surface"
                >
                  {/* Hospital heading */}
                  <div className="flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center">
                    <button
                      onClick={() => toggleHospital(hospital.id)}
                      className="flex min-w-0 items-center gap-3 text-left"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F1EB] text-[#176B55] dark:bg-[#1C382D] dark:text-[#49A887]">
                        <Building2 size={19} />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {hospital.name}
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          {hospital.location}
                        </p>
                        <p className="mt-1 text-[11px] text-muted">
                          {totalHospitalAdmins} administrators
                        </p>
                      </div>

                      <span className="ml-1 text-muted">
                        {isExpanded ? (
                          <ChevronUp size={17} />
                        ) : (
                          <ChevronDown size={17} />
                        )}
                      </span>
                    </button>

                    <div className="flex items-center gap-3 pl-14 sm:pl-0">
                      <span className="rounded-full bg-[#E8F1EB] px-2.5 py-1 text-[10px] font-medium text-[#176B55] dark:bg-[#1C382D] dark:text-[#75CBA7]">
                        {hospital.admins.length} shown
                      </span>

                      <button
                        onClick={() => openAddModal(hospital.id)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#176B55]/20 px-3 text-xs font-medium text-[#176B55] transition hover:bg-[#E8F1EB] dark:border-[#49A887]/30 dark:text-[#49A887] dark:hover:bg-[#1C382D]"
                      >
                        <Plus size={14} />
                        Add admin
                      </button>
                    </div>
                  </div>

                  {/* Administrator list */}
                  {isExpanded && (
                    <div className="border-t border-border">
                      {hospital.admins.map((admin) => (
                        <div
                          key={admin.id}
                          className="flex flex-col justify-between gap-3 border-b border-border px-5 py-4 last:border-b-0 hover:bg-background/60 sm:flex-row sm:items-center"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F1EB] text-xs font-semibold text-[#176B55] dark:bg-[#1C382D] dark:text-[#49A887]">
                              {admin.name
                                .split(" ")
                                .map((part) => part[0])
                                .slice(0, 2)
                                .join("")
                                .toUpperCase()}
                            </div>

                            <div className="min-w-0">
                              <p className="text-sm font-medium">
                                {admin.name}
                              </p>
                              <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-muted">
                                <Mail size={12} />
                                {admin.email}
                              </p>
                              <p className="mt-1 text-[10px] text-muted">
                                Joined {admin.joined}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-4 pl-[52px] sm:pl-0">
                            <span
                              className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${
                                admin.status === "Active"
                                  ? "bg-[#E8F1EB] text-[#176B55] dark:bg-[#1C382D] dark:text-[#75CBA7]"
                                  : "bg-background text-muted"
                              }`}
                            >
                              {admin.status}
                            </span>

                            <button
                              onClick={() =>
                                setDeleteTarget({
                                  hospitalId: hospital.id,
                                  adminId: admin.id,
                                  name: admin.name,
                                })
                              }
                              title="Delete administrator"
                              aria-label={`Delete ${admin.name}`}
                              className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 dark:hover:text-red-400"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </section>

        {/* Footer */}
        <footer className="mt-9 flex flex-col justify-between gap-2 border-t border-border py-5 text-[11px] text-muted sm:flex-row">
          <span>IMPEX Platform Administration</span>
          <span>Administrator management</span>
        </footer>
      </div>

      {/* Add administrator modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4 py-6 backdrop-blur-[2px]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-admin-title"
            className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-2xl"
          >
            <div className="mb-6 flex items-start justify-between">
              <div>
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F1EB] text-[#176B55] dark:bg-[#1C382D] dark:text-[#49A887]">
                  <UserRound size={19} />
                </div>
                <h2 id="add-admin-title" className="text-lg font-semibold">
                  Add administrator
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Create an administrator for a hospital.
                </p>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                aria-label="Close dialog"
                className="rounded-lg p-2 text-muted transition hover:bg-background hover:text-foreground"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={addAdmin} className="space-y-4">
              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Hospital
                </label>
                <select
                  required
                  value={selectedHospital}
                  onChange={(e) => setSelectedHospital(e.target.value)}
                  className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-[#176B55]"
                >
                  <option value="" disabled>
                    Select a hospital
                  </option>
                  {hospitals.map((hospital) => (
                    <option key={hospital.id} value={hospital.id}>
                      {hospital.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="admin-name"
                  className="mb-2 block text-xs font-semibold"
                >
                  Full name
                </label>
                <input
                  id="admin-name"
                  required
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  placeholder="Enter administrator name"
                  className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none placeholder:text-muted/60 focus:border-[#176B55]"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-2 block text-xs font-semibold"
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
                  className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none placeholder:text-muted/60 focus:border-[#176B55]"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-border pt-5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-10 rounded-lg border border-border px-4 text-xs font-medium transition hover:bg-background"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={
                    !selectedHospital || !adminName.trim() || !adminEmail.trim()
                  }
                  className="h-10 rounded-lg bg-[#176B55] px-4 text-xs font-medium text-white transition hover:bg-[#125642] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Create administrator
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 px-4 backdrop-blur-[2px]">
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-admin-title"
            className="w-full max-w-sm rounded-2xl border border-border bg-surface p-6 shadow-2xl"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400">
              <Trash2 size={19} />
            </div>

            <h2 id="delete-admin-title" className="text-base font-semibold">
              Delete administrator?
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-foreground">
                {deleteTarget.name}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="h-10 rounded-lg border border-border px-4 text-xs font-medium transition hover:bg-background"
              >
                Cancel
              </button>

              <button
                onClick={deleteAdmin}
                className="h-10 rounded-lg bg-red-600 px-4 text-xs font-medium text-white transition hover:bg-red-700"
              >
                Delete administrator
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
