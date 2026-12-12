"use client";

import { useEffect, useMemo, useState } from "react";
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
} from "lucide-react";

import { createHospital } from "@/app/actions/super-admin/hospital/addHospital";
import { getHospitals } from "@/app/actions/super-admin/hospital/getHospitals";

type HospitalStatus = "Active" | "Inactive" | "Suspended";

type HospitalData = {
  id: string;
  code: string;
  name: string;
  location: string;
  admins: number;
  records: number;
  patients: number;
  status: HospitalStatus;
  createdAt: string;
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatStatus(status: string): HospitalStatus {
  switch (status) {
    case "ACTIVE":
      return "Active";
    case "INACTIVE":
      return "Inactive";
    case "SUSPENDED":
      return "Suspended";
    default:
      return "Inactive";
  }
}

export default function HospitalsPage() {
  const router = useRouter();

  const [hospitals, setHospitals] = useState<HospitalData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All hospitals");
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
  });

  const [formError, setFormError] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  // Fetch hospitals from the database.
  async function loadHospitals() {
    setIsLoading(true);
    setLoadError("");

    try {
      const data = await getHospitals();

      const formattedHospitals: HospitalData[] = data.map((hospital) => ({
        id: hospital.id,
        code: hospital.code,
        name: hospital.name,
        location: [hospital.city, hospital.state].filter(Boolean).join(", "),
        admins: hospital.admins,
        patients: hospital.patients,
        records: hospital.records,
        status: formatStatus(hospital.status),
        createdAt: new Date(hospital.createdAt).toISOString(),
      }));

      setHospitals(formattedHospitals);
    } catch (error) {
      console.error("Failed to load hospitals:", error);
      setLoadError("Unable to load hospitals. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    (() => {
      loadHospitals();
    })();
  }, []);

  const filteredHospitals = useMemo(() => {
    const query = search.toLowerCase().trim();

    return hospitals.filter((hospital) => {
      const matchesSearch =
        !query ||
        hospital.name.toLowerCase().includes(query) ||
        hospital.location.toLowerCase().includes(query) ||
        hospital.code.toLowerCase().includes(query);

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

  async function handleCreateHospital(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (isCreating) return;

    setFormError("");
    setIsCreating(true);

    try {
      const result = await createHospital(formData);

      if (!result.success || !result.hospital) {
        setFormError(result.error || "Unable to create hospital.");
        return;
      }

      setFormData({
        name: "",
        address: "",
        city: "",
        state: "",
        postalCode: "",
      });

      setShowCreateModal(false);

      // Reload from database so counts and status stay authoritative.
      await loadHospitals();
      router.refresh();
    } catch (error) {
      console.error("Create hospital failed:", error);
      setFormError("Something went wrong. Please try again.");
    } finally {
      setIsCreating(false);
    }
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.push("/super-admin")}
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-primary"
          >
            <ArrowLeft size={16} />
            Back to dashboard
          </button>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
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
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary-hover"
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
                      {isLoading ? "—" : stat.value}
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      {stat.description}
                    </p>
                  </div>

                  <div className="rounded-xl bg-accent-soft p-3 text-primary">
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

            {!isLoading && (
              <div className="text-xs font-medium text-muted">
                {activeHospitals} active · {hospitals.length - activeHospitals}{" "}
                inactive
              </div>
            )}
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
                placeholder="Search hospital name, location or code..."
                className="h-11 w-full rounded-xl border border-input-border bg-input pl-10 pr-4 text-sm outline-none transition placeholder:text-muted focus:border-input-focus focus:ring-2 focus:ring-input-focus/10"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-11 rounded-xl border border-input-border bg-input px-4 text-sm outline-none focus:border-input-focus sm:w-48"
            >
              <option>All hospitals</option>
              <option>Active</option>
              <option>Inactive</option>
              <option>Suspended</option>
            </select>
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="rounded-2xl border border-border bg-surface px-5 py-16 text-center">
              <div className="mx-auto mb-3 h-7 w-7 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
              <p className="text-sm font-medium">Loading hospitals...</p>
            </div>
          )}

          {/* Error */}
          {!isLoading && loadError && (
            <div className="rounded-2xl border border-danger/20 bg-danger-soft px-5 py-10 text-center">
              <p className="text-sm font-semibold text-danger">{loadError}</p>

              <button
                onClick={loadHospitals}
                className="mt-3 text-xs font-semibold text-primary hover:underline"
              >
                Try again
              </button>
            </div>
          )}

          {/* Hospital cards */}
          {!isLoading && !loadError && filteredHospitals.length > 0 && (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {filteredHospitals.map((hospital) => (
                <button
                  key={hospital.id}
                  onClick={() =>
                    router.push(`/superadmin/hospitals/${hospital.id}`)
                  }
                  className="group rounded-2xl border border-border bg-surface p-5 text-left transition hover:border-border-strong hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-primary">
                        <Building2 size={22} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate text-base font-bold transition group-hover:text-primary">
                          {hospital.name}
                        </h3>

                        <p className="mt-1 font-mono text-xs text-muted">
                          {hospital.code}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        hospital.status === "Active"
                          ? "bg-success-soft text-success"
                          : hospital.status === "Suspended"
                            ? "bg-danger-soft text-danger"
                            : "bg-background text-muted"
                      }`}
                    >
                      {hospital.status}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-2 text-sm text-muted">
                    <MapPin size={15} />
                    {hospital.location || "Location not provided"}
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

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition group-hover:gap-2">
                      View details
                      <ChevronRight size={15} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Empty state */}
          {!isLoading && !loadError && filteredHospitals.length === 0 && (
            <div className="rounded-2xl border border-border bg-surface px-5 py-16 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-background text-muted">
                <Building2 size={22} />
              </div>

              <p className="text-sm font-semibold">
                {hospitals.length === 0
                  ? "No hospitals registered yet"
                  : "No hospitals found"}
              </p>

              <p className="mt-1 text-xs text-muted">
                {hospitals.length === 0
                  ? "Add your first hospital to get started."
                  : "Try adjusting your search or filters."}
              </p>

              {hospitals.length === 0 ? (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground"
                >
                  <Plus size={15} />
                  Add hospital
                </button>
              ) : (
                <button
                  onClick={() => {
                    setSearch("");
                    setStatusFilter("All hospitals");
                  }}
                  className="mt-3 text-xs font-semibold text-primary hover:underline"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}
        </section>
      </div>

      {/* Create hospital modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[3px]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !isCreating) {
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
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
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
                type="button"
                onClick={() => {
                  setShowCreateModal(false);
                  setFormError("");
                }}
                disabled={isCreating}
                className="rounded-lg p-2 text-muted transition hover:bg-background disabled:opacity-50"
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
                    required
                    disabled={isCreating}
                    className="h-11 w-full rounded-xl border border-input-border bg-input px-3 text-sm outline-none transition placeholder:text-muted focus:border-input-focus focus:ring-2 focus:ring-input-focus/10 disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hospital-address"
                    className="mb-1.5 block text-xs font-semibold"
                  >
                    Full address
                  </label>

                  <input
                    id="hospital-address"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData((current) => ({
                        ...current,
                        address: e.target.value,
                      }))
                    }
                    placeholder="Street, building, area"
                    required
                    disabled={isCreating}
                    className="h-11 w-full rounded-xl border border-input-border bg-input px-3 text-sm outline-none transition placeholder:text-muted focus:border-input-focus focus:ring-2 focus:ring-input-focus/10 disabled:opacity-60"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="hospital-city"
                      className="mb-1.5 block text-xs font-semibold"
                    >
                      City
                    </label>

                    <input
                      id="hospital-city"
                      value={formData.city}
                      onChange={(e) =>
                        setFormData((current) => ({
                          ...current,
                          city: e.target.value,
                        }))
                      }
                      placeholder="Pune"
                      required
                      disabled={isCreating}
                      className="h-11 w-full rounded-xl border border-input-border bg-input px-3 text-sm outline-none transition placeholder:text-muted focus:border-input-focus focus:ring-2 focus:ring-input-focus/10 disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hospital-state"
                      className="mb-1.5 block text-xs font-semibold"
                    >
                      State
                    </label>

                    <input
                      id="hospital-state"
                      value={formData.state}
                      onChange={(e) =>
                        setFormData((current) => ({
                          ...current,
                          state: e.target.value,
                        }))
                      }
                      placeholder="Maharashtra"
                      required
                      disabled={isCreating}
                      className="h-11 w-full rounded-xl border border-input-border bg-input px-3 text-sm outline-none transition placeholder:text-muted focus:border-input-focus focus:ring-2 focus:ring-input-focus/10 disabled:opacity-60"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hospital-postal-code"
                    className="mb-1.5 block text-xs font-semibold"
                  >
                    Postal code{" "}
                    <span className="font-normal text-muted">(Optional)</span>
                  </label>

                  <input
                    id="hospital-postal-code"
                    value={formData.postalCode}
                    onChange={(e) =>
                      setFormData((current) => ({
                        ...current,
                        postalCode: e.target.value,
                      }))
                    }
                    placeholder="411001"
                    disabled={isCreating}
                    className="h-11 w-full rounded-xl border border-input-border bg-input px-3 text-sm outline-none transition placeholder:text-muted focus:border-input-focus focus:ring-2 focus:ring-input-focus/10 disabled:opacity-60"
                  />
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="mt-3 rounded-lg border border-danger/20 bg-danger-soft px-3 py-2.5 text-xs font-medium text-danger"
                >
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
                  disabled={isCreating}
                  className="rounded-xl border border-border px-4 py-2.5 text-sm font-semibold transition hover:bg-background disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isCreating}
                  className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isCreating ? "Creating..." : "Create hospital"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
