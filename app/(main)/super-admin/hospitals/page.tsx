"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Search,
  Building2,
  Users,
  FileText,
  MapPin,
  Plus,
  X,
  ChevronRight,
  Activity,
  Hospital,
} from "lucide-react";

type HospitalStatus = "Active" | "Inactive";

type HospitalData = {
  id: string;
  name: string;
  location: string;
  admins: number;
  records: number;
  patients: number;
  status: HospitalStatus;
  createdAt: string;
};

const initialHospitals: HospitalData[] = [
  {
    id: "HSP-001",
    name: "Apollo Hospital",
    location: "Pune, Maharashtra",
    admins: 3,
    records: 1240,
    patients: 480,
    status: "Active",
    createdAt: "2026-09-12",
  },
  {
    id: "HSP-002",
    name: "City Care Medical",
    location: "Mumbai, Maharashtra",
    admins: 2,
    records: 860,
    patients: 320,
    status: "Active",
    createdAt: "2026-09-18",
  },
  {
    id: "HSP-003",
    name: "Sunrise Multispeciality",
    location: "Bangalore, Karnataka",
    admins: 2,
    records: 720,
    patients: 280,
    status: "Active",
    createdAt: "2026-10-02",
  },
  {
    id: "HSP-004",
    name: "Green Valley Hospital",
    location: "Hyderabad, Telangana",
    admins: 1,
    records: 540,
    patients: 190,
    status: "Active",
    createdAt: "2026-10-15",
  },
  {
    id: "HSP-005",
    name: "Lifeline Healthcare",
    location: "Delhi, India",
    admins: 1,
    records: 310,
    patients: 120,
    status: "Inactive",
    createdAt: "2026-10-22",
  },
];

function formatDate(value: string) {
  return new Date(value + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function HospitalsPage() {
  const router = useRouter();

  const [hospitals, setHospitals] = useState<HospitalData[]>(initialHospitals);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All hospitals");
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    location: "",
  });

  const [formError, setFormError] = useState("");

  const filteredHospitals = useMemo(() => {
    const query = search.toLowerCase().trim();

    return hospitals.filter((hospital) => {
      const matchesSearch =
        !query ||
        hospital.name.toLowerCase().includes(query) ||
        hospital.location.toLowerCase().includes(query) ||
        hospital.id.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All hospitals" || hospital.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [hospitals, search, statusFilter]);

  const totalPatients = hospitals.reduce(
    (sum, hospital) => sum + hospital.patients,
    0,
  );

  const totalRecords = hospitals.reduce(
    (sum, hospital) => sum + hospital.records,
    0,
  );

  const totalAdmins = hospitals.reduce(
    (sum, hospital) => sum + hospital.admins,
    0,
  );

  const activeHospitals = hospitals.filter(
    (hospital) => hospital.status === "Active",
  ).length;

  const handleCreateHospital = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    const name = formData.name.trim();
    const location = formData.location.trim();

    if (!name || !location) {
      setFormError("Please complete all fields.");
      return;
    }

    const duplicate = hospitals.some(
      (hospital) => hospital.name.toLowerCase() === name.toLowerCase(),
    );

    if (duplicate) {
      setFormError("A hospital with this name already exists.");
      return;
    }

    const newHospital: HospitalData = {
      id: `HSP-${String(hospitals.length + 1).padStart(3, "0")}`,
      name,
      location,
      admins: 0,
      records: 0,
      patients: 0,
      status: "Active",
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setHospitals((current) => [newHospital, ...current]);
    setFormData({ name: "", location: "" });
    setShowCreateModal(false);
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.push("/super-admin")}
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-[#176B55] dark:hover:text-[#49A887]"
          >
            <ArrowLeft size={16} />
            Back to dashboard
          </button>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#176B55] dark:text-[#49A887]">
                Platform management
              </p>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Hospitals
              </h1>

              <p className="mt-2 text-sm text-muted">
                Manage hospitals registered on the IMPEX platform.
              </p>
            </div>

            <button
              onClick={() => {
                setFormError("");
                setShowCreateModal(true);
              }}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#176B55] px-5 text-sm font-semibold text-white transition hover:bg-[#125642] dark:bg-[#287C61] dark:hover:bg-[#329271]"
            >
              <Plus size={17} />
              Add hospital
            </button>
          </div>
        </div>

        {/* Statistics */}
        <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Total hospitals",
              value: hospitals.length,
              icon: Building2,
              description: "Registered facilities",
            },
            {
              label: "Total patients",
              value: totalPatients.toLocaleString("en-IN"),
              icon: Users,
              description: "Across all hospitals",
            },
            {
              label: "Hospital admins",
              value: totalAdmins,
              icon: Activity,
              description: "Assigned administrators",
            },
            {
              label: "Medical records",
              value: totalRecords.toLocaleString("en-IN"),
              icon: FileText,
              description: "Total records",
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
                    <p className="mt-3 text-3xl font-bold tracking-tight">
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

        {/* Hospital directory */}
        <section>
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-bold">Hospital directory</h2>
              <p className="mt-1 text-xs text-muted">
                View and manage all registered hospitals.
              </p>
            </div>

            <div className="text-xs font-medium text-muted">
              {activeHospitals} active · {hospitals.length - activeHospitals}{" "}
              inactive
            </div>
          </div>

          {/* Search and filters */}
          <div className="mb-5 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search hospital name, location or ID..."
                className="h-11 w-full rounded-xl border border-border bg-surface pl-10 pr-4 text-sm outline-none transition placeholder:text-muted focus:border-[#176B55] focus:ring-2 focus:ring-[#176B55]/10 dark:focus:border-[#49A887]"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-11 rounded-xl border border-border bg-surface px-4 text-sm outline-none focus:border-[#176B55] dark:focus:border-[#49A887] sm:w-48"
            >
              <option>All hospitals</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>

          {/* Cards */}
          {filteredHospitals.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {filteredHospitals.map((hospital) => (
                <button
                  key={hospital.id}
                  onClick={() =>
                    router.push(`/super-admin/hospitals/${hospital.id}`)
                  }
                  className="group rounded-2xl border border-border bg-surface p-5 text-left transition hover:border-[#A8C8B5] hover:shadow-md dark:hover:border-[#426B58]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F1EB] text-[#176B55] dark:bg-[#203B30] dark:text-[#49A887]">
                        <Building2 size={22} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate text-base font-bold transition group-hover:text-[#176B55] dark:group-hover:text-[#49A887]">
                          {hospital.name}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-muted">
                          {hospital.id}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        hospital.status === "Active"
                          ? "bg-[#E8F1EB] text-[#176B55] dark:bg-[#203B30] dark:text-[#70C5A2]"
                          : "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
                      }`}
                    >
                      {hospital.status}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-2 text-sm text-muted">
                    <MapPin size={15} />
                    {hospital.location}
                  </div>

                  <div className="my-5 grid grid-cols-3 divide-x divide-border rounded-xl bg-background py-3">
                    <div className="px-2 text-center">
                      <p className="text-lg font-bold">
                        {hospital.patients.toLocaleString("en-IN")}
                      </p>
                      <p className="mt-1 text-[11px] text-muted">Patients</p>
                    </div>

                    <div className="px-2 text-center">
                      <p className="text-lg font-bold">
                        {hospital.records.toLocaleString("en-IN")}
                      </p>
                      <p className="mt-1 text-[11px] text-muted">Records</p>
                    </div>

                    <div className="px-2 text-center">
                      <p className="text-lg font-bold">{hospital.admins}</p>
                      <p className="mt-1 text-[11px] text-muted">Admins</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-border pt-4">
                    <p className="text-xs text-muted">
                      Added {formatDate(hospital.createdAt)}
                    </p>

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#176B55] transition group-hover:gap-2 dark:text-[#49A887]">
                      View details
                      <ChevronRight size={15} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-surface px-5 py-16 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-background text-muted">
                <Building2 size={22} />
              </div>

              <p className="text-sm font-semibold">No hospitals found</p>
              <p className="mt-1 text-xs text-muted">
                Try adjusting your search or filters.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setStatusFilter("All hospitals");
                }}
                className="mt-3 text-xs font-semibold text-[#176B55] hover:underline dark:text-[#49A887]"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        <div className="mt-6 flex items-start gap-2 rounded-xl border border-border bg-surface p-4 text-xs leading-relaxed text-muted">
          <Hospital size={15} className="mt-0.5 shrink-0" />
          <p>
            Demonstration data only. Hospital creation and management must
            eventually use authenticated server actions and persistent database
            records. Hospital access must be enforced server-side.
          </p>
        </div>
      </div>

      {/* Create hospital modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[3px]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowCreateModal(false);
              setFormError("");
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-hospital-title"
            className="w-full max-w-md overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-border p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#176B55] dark:text-[#49A887]">
                  Platform management
                </p>
                <h2
                  id="create-hospital-title"
                  className="mt-1 text-lg font-bold"
                >
                  Add a hospital
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Register a new healthcare facility.
                </p>
              </div>

              <button
                onClick={() => {
                  setShowCreateModal(false);
                  setFormError("");
                }}
                className="rounded-lg p-2 text-muted transition hover:bg-background"
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleCreateHospital} className="p-5">
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="hospital-name"
                    className="mb-1.5 block text-xs font-semibold"
                  >
                    Hospital name
                  </label>
                  <input
                    id="hospital-name"
                    autoFocus
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((current) => ({
                        ...current,
                        name: e.target.value,
                      }))
                    }
                    placeholder="e.g. Apollo Hospital"
                    className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none transition placeholder:text-muted focus:border-[#176B55] focus:ring-2 focus:ring-[#176B55]/10 dark:focus:border-[#49A887]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hospital-location"
                    className="mb-1.5 block text-xs font-semibold"
                  >
                    Location
                  </label>
                  <input
                    id="hospital-location"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData((current) => ({
                        ...current,
                        location: e.target.value,
                      }))
                    }
                    placeholder="e.g. Pune, Maharashtra"
                    className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none transition placeholder:text-muted focus:border-[#176B55] focus:ring-2 focus:ring-[#176B55]/10 dark:focus:border-[#49A887]"
                  />
                </div>
              </div>

              {formError && (
                <p className="mt-3 text-xs font-medium text-red-600 dark:text-red-400">
                  {formError}
                </p>
              )}

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateModal(false);
                    setFormError("");
                  }}
                  className="rounded-xl border border-border px-4 py-2.5 text-sm font-semibold transition hover:bg-background"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-[#176B55] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#125642] dark:bg-[#287C61] dark:hover:bg-[#329271]"
                >
                  Create hospital
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
