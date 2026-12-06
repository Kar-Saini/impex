"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  Building2,
  CalendarDays,
  Plus,
  Search,
  X,
} from "lucide-react";

type Hospital = {
  id: number;
  name: string;
  location: string;
  admins: number;
  records: number;
  status: "Active" | "Inactive";
};

const initialHospitals: Hospital[] = [
  {
    id: 1,
    name: "Apollo Hospital",
    location: "Pune, Maharashtra",
    admins: 8,
    records: 1240,
    status: "Active",
  },
  {
    id: 2,
    name: "City Care Medical",
    location: "Mumbai, Maharashtra",
    admins: 5,
    records: 986,
    status: "Active",
  },
  {
    id: 3,
    name: "Sunrise Multispeciality",
    location: "Bangalore, Karnataka",
    admins: 6,
    records: 842,
    status: "Active",
  },
  {
    id: 4,
    name: "Green Valley Hospital",
    location: "Hyderabad, Telangana",
    admins: 4,
    records: 654,
    status: "Active",
  },
  {
    id: 5,
    name: "Lifeline Healthcare",
    location: "Delhi, India",
    admins: 3,
    records: 512,
    status: "Active",
  },
];

function HospitalCard({
  hospital,
  onView,
}: {
  hospital: Hospital;
  onView: (hospital: Hospital) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onView(hospital)}
      className="group w-full cursor-pointer rounded-2xl border border-border bg-surface p-5 text-left transition duration-200 hover:-translate-y-1 hover:border-[#39875C]/40 hover:shadow-xl hover:shadow-[#1C3026]/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39875C]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#39875C]/10 text-[#39875C]">
            <Building2 size={21} />
          </div>

          <div className="min-w-0">
            <h3 className="truncate font-semibold text-foreground">
              {hospital.name}
            </h3>
            <p className="mt-0.5 truncate text-xs text-muted">
              {hospital.location}
            </p>
          </div>
        </div>

        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#39875C]/10 px-2.5 py-1 text-[10px] font-semibold text-[#39875C]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#39875C]" />
          {hospital.status}
        </span>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-3">
        <div>
          <p className="text-xs text-muted">Total records</p>
          <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {hospital.records.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="border-l border-border pl-5">
          <p className="text-xs text-muted">Administrators</p>
          <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {hospital.admins}
          </p>
        </div>
      </div>
    </button>
  );
}

export default function DashboardPage() {
  const router = useRouter();

  const [hospitals, setHospitals] = useState(initialHospitals);
  const [search, setSearch] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [hospitalName, setHospitalName] = useState("");
  const [hospitalLocation, setHospitalLocation] = useState("");

  const totalRecords = hospitals.reduce(
    (total, hospital) => total + hospital.records,
    0,
  );

  const totalAdmins = hospitals.reduce(
    (sum, hospital) => sum + hospital.admins,
    0,
  );

  const filteredHospitals = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return hospitals;

    return hospitals.filter(
      (hospital) =>
        hospital.name.toLowerCase().includes(query) ||
        hospital.location.toLowerCase().includes(query),
    );
  }, [hospitals, search]);

  function createHospital(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!hospitalName.trim()) return;

    const newHospital: Hospital = {
      id: Date.now(),
      name: hospitalName.trim(),
      location: hospitalLocation.trim() || "Location not added",
      admins: 0,
      records: 0,
      status: "Active",
    };

    setHospitals((current) => [newHospital, ...current]);
    setHospitalName("");
    setHospitalLocation("");
    setShowCreateModal(false);
  }

  return (
    <main className="min-h-screen bg-background px-4 pb-12 pt-8 text-foreground sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#39875C]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#39875C]" />
              Super Admin Workspace
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Hospitals
            </h1>

            <p className="mt-2 text-sm text-muted">
              Manage your healthcare network from one place.
            </p>
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#26734D] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#26734D]/15 transition hover:bg-[#1D603F]"
          >
            <Plus size={18} />
            Create hospital
          </button>
        </div>

        {/* Overview */}
        <section className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">Total hospitals</span>
              <Building2 size={18} className="text-[#39875C]" />
            </div>
            <p className="mt-3 text-3xl font-semibold tabular-nums">
              {hospitals.length.toString().padStart(2, "0")}
            </p>
            <p className="mt-1 text-xs text-muted">Across your network</p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">Total records</span>
              <Activity size={18} className="text-[#39875C]" />
            </div>
            <p className="mt-3 text-3xl font-semibold tabular-nums">
              {totalRecords.toLocaleString("en-IN")}
            </p>
            <p className="mt-1 text-xs text-muted">Across all hospitals</p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">Total administrators</span>
              <CalendarDays size={18} className="text-[#39875C]" />
            </div>
            <p className="mt-3 text-3xl font-semibold tabular-nums">
              {totalAdmins}
            </p>
            <p className="mt-1 text-xs text-muted">Across all hospitals</p>
          </div>
        </section>

        {/* Hospital list */}
        <section className="mt-10">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-lg font-semibold">Your hospitals</h2>
              <p className="mt-1 text-xs text-muted">
                Select a hospital to view its details.
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search hospitals..."
                className="w-full rounded-xl border border-border bg-surface py-2.5 pl-9 pr-3 text-xs outline-none transition placeholder:text-muted/60 focus:border-[#39875C]"
              />
            </div>
          </div>

          {filteredHospitals.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredHospitals.map((hospital) => (
                <HospitalCard
                  key={hospital.id}
                  hospital={hospital}
                  onView={(hospital) => router.push(`/hospital/${hospital.id}`)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-surface px-5 py-16 text-center">
              <Building2 className="mx-auto text-muted" size={28} />
              <h3 className="mt-3 font-semibold">No hospitals found</h3>
              <p className="mt-1 text-sm text-muted">
                Try a different search or create a new hospital.
              </p>
            </div>
          )}
        </section>
      </div>

      {/* Create hospital modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setShowCreateModal(false);
          }}
        >
          <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-2xl">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold">Create hospital</h2>
                <p className="mt-1 text-sm text-muted">
                  Add a new facility to your network.
                </p>
              </div>

              <button
                onClick={() => setShowCreateModal(false)}
                className="rounded-lg p-2 text-muted transition hover:bg-background hover:text-foreground"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={createHospital} className="space-y-5">
              <div>
                <label
                  htmlFor="hospital-name"
                  className="mb-2 block text-sm font-medium"
                >
                  Hospital name
                </label>
                <input
                  id="hospital-name"
                  autoFocus
                  required
                  value={hospitalName}
                  onChange={(e) => setHospitalName(e.target.value)}
                  placeholder="e.g. Apollo Hospital"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-[#39875C] focus:ring-4 focus:ring-[#39875C]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="hospital-location"
                  className="mb-2 block text-sm font-medium"
                >
                  Location <span className="text-muted">(Optional)</span>
                </label>
                <input
                  id="hospital-location"
                  value={hospitalLocation}
                  onChange={(e) => setHospitalLocation(e.target.value)}
                  placeholder="City, State"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-[#39875C] focus:ring-4 focus:ring-[#39875C]/10"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 rounded-xl border border-border px-4 py-3 text-sm font-semibold transition hover:bg-background"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#26734D] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1D603F]"
                >
                  <Plus size={16} />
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
