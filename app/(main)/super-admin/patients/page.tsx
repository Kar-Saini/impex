"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Search,
  Users,
  UserRound,
  Activity,
  Building2,
  X,
  Eye,
  CalendarDays,
  Phone,
  Mail,
  ChevronDown,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { getAllPatients } from "@/app/actions/super-admin/patient/getPatients";

type PatientStatus = "Active" | "Inactive";

type Patient = {
  id: string;
  patientNumber: string;
  name: string;
  age: number | null;
  gender: "Male" | "Female" | "Other";
  phone: string;
  email: string;
  hospital: string;
  hospitalId: string;
  registeredOn: string;
  status: PatientStatus;
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function PatientsPage() {
  const router = useRouter();

  const [patients, setPatients] = useState<Patient[]>([]);
  const [hospitals, setHospitals] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [search, setSearch] = useState("");
  const [hospitalFilter, setHospitalFilter] = useState("All hospitals");
  const [genderFilter, setGenderFilter] = useState("All genders");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  useEffect(() => {
    async function loadPatients() {
      try {
        setIsLoading(true);
        setLoadError("");

        const result = await getAllPatients();

        const mappedPatients: Patient[] = result.map((patient) => {
          const age = patient.dateOfBirth
            ? Math.floor(
                (Date.now() - new Date(patient.dateOfBirth).getTime()) /
                  (365.2425 * 24 * 60 * 60 * 1000),
              )
            : null;

          return {
            id: patient.id,
            patientNumber: patient.patientNumber,
            name: patient.name,
            age,
            gender:
              patient.gender === "MALE"
                ? "Male"
                : patient.gender === "FEMALE"
                  ? "Female"
                  : "Other",
            phone: patient.phone ?? "—",
            email: patient.email ?? "—",
            hospital: patient.hospital.name,
            hospitalId: patient.hospital.code,
            registeredOn: new Date(patient.createdAt).toISOString(),
            status: patient.status === "ACTIVE" ? "Active" : "Inactive",
          };
        });

        setPatients(mappedPatients);

        setHospitals([
          ...new Set(mappedPatients.map((patient) => patient.hospital)),
        ]);
      } catch (error) {
        console.error("Failed to load patients:", error);
        setLoadError("Unable to load patients. Please try again.");
      } finally {
        setIsLoading(false);
      }
    }

    loadPatients();
  }, []);

  const filteredPatients = useMemo(() => {
    return patients.filter((patient) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        !query ||
        patient.name.toLowerCase().includes(query) ||
        patient.patientNumber.toLowerCase().includes(query) ||
        patient.email.toLowerCase().includes(query) ||
        patient.phone.toLowerCase().includes(query) ||
        patient.hospital.toLowerCase().includes(query);

      const matchesHospital =
        hospitalFilter === "All hospitals" ||
        patient.hospital === hospitalFilter;

      const matchesGender =
        genderFilter === "All genders" || patient.gender === genderFilter;

      const matchesStatus =
        statusFilter === "All statuses" || patient.status === statusFilter;

      return matchesSearch && matchesHospital && matchesGender && matchesStatus;
    });
  }, [patients, search, hospitalFilter, genderFilter, statusFilter]);

  const activePatients = patients.filter(
    (patient) => patient.status === "Active",
  ).length;

  const femalePatients = patients.filter(
    (patient) => patient.gender === "Female",
  ).length;

  const hospitalsWithPatients = new Set(
    patients.map((patient) => patient.hospitalId),
  ).size;

  const clearFilters = () => {
    setSearch("");
    setHospitalFilter("All hospitals");
    setGenderFilter("All genders");
    setStatusFilter("All statuses");
  };

  const hasFilters =
    search ||
    hospitalFilter !== "All hospitals" ||
    genderFilter !== "All genders" ||
    statusFilter !== "All statuses";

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
                Patients
              </h1>

              <p className="mt-2 text-sm text-muted">
                View and manage patient registrations across all hospitals.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-muted">
              <Users size={17} className="text-[#176B55] dark:text-[#49A887]" />
              <span>{patients.length} registered patients</span>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Total patients",
              value: patients.length,
              icon: Users,
              description: "Across the platform",
            },
            {
              label: "Active patients",
              value: activePatients,
              icon: Activity,
              description: "Currently active",
            },
            {
              label: "Female patients",
              value: femalePatients,
              icon: UserRound,
              description: "Registered patients",
            },
            {
              label: "Hospitals",
              value: hospitalsWithPatients,
              icon: Building2,
              description: "With patient registrations",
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

        {/* Patient directory */}
        <section className="overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="border-b border-border p-5 sm:p-6">
            <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-base font-bold">Patient directory</h2>
                <p className="mt-1 text-xs text-muted">
                  Search and filter patient registrations.
                </p>
              </div>

              <span className="text-xs font-medium text-muted">
                Showing {filteredPatients.length} of {patients.length}
              </span>
            </div>

            <div className="flex flex-col gap-3 lg:flex-row">
              <div className="relative flex-1">
                <Search
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, patient ID, email or phone..."
                  className="h-11 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-sm outline-none transition placeholder:text-muted focus:border-[#176B55] focus:ring-2 focus:ring-[#176B55]/10 dark:focus:border-[#49A887]"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:w-[570px]">
                <div className="relative">
                  <select
                    value={hospitalFilter}
                    onChange={(e) => setHospitalFilter(e.target.value)}
                    className="h-11 w-full appearance-none rounded-xl border border-border bg-background px-3 pr-9 text-sm outline-none focus:border-[#176B55] dark:focus:border-[#49A887]"
                  >
                    <option>All hospitals</option>

                    {hospitals.map((hospital) => (
                      <option key={hospital}>{hospital}</option>
                    ))}
                  </select>

                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                  />
                </div>

                <div className="relative">
                  <select
                    value={genderFilter}
                    onChange={(e) => setGenderFilter(e.target.value)}
                    className="h-11 w-full appearance-none rounded-xl border border-border bg-background px-3 pr-9 text-sm outline-none focus:border-[#176B55] dark:focus:border-[#49A887]"
                  >
                    <option>All genders</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>

                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                  />
                </div>

                <div className="relative">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="h-11 w-full appearance-none rounded-xl border border-border bg-background px-3 pr-9 text-sm outline-none focus:border-[#176B55] dark:focus:border-[#49A887]"
                  >
                    <option>All statuses</option>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>

                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                  />
                </div>
              </div>
            </div>

            {hasFilters && (
              <div className="mt-3 flex justify-end">
                <button
                  onClick={clearFilters}
                  className="text-xs font-semibold text-[#176B55] hover:underline dark:text-[#49A887]"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="border-b border-border bg-background/70">
                  {[
                    "Patient",
                    "Patient ID",
                    "Hospital",
                    "Age / Gender",
                    "Registered on",
                    "Status",
                    "",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-5 py-3.5 text-[11px] font-bold uppercase tracking-wider text-muted"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {isLoading && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-5 py-16 text-center text-sm text-muted"
                    >
                      Loading patients...
                    </td>
                  </tr>
                )}

                {!isLoading && loadError && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-5 py-16 text-center text-sm text-danger"
                    >
                      {loadError}
                    </td>
                  </tr>
                )}

                {!isLoading &&
                  !loadError &&
                  filteredPatients.map((patient) => (
                    <tr
                      key={patient.id}
                      className="transition hover:bg-background/60"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8F1EB] text-sm font-bold text-[#176B55] dark:bg-[#203B30] dark:text-[#49A887]">
                            {patient.name
                              .split(" ")
                              .map((part) => part[0])
                              .join("")
                              .slice(0, 2)}
                          </div>

                          <div>
                            <p className="text-sm font-semibold">
                              {patient.name}
                            </p>

                            <p className="mt-0.5 text-xs text-muted">
                              {patient.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className="font-mono text-xs font-medium text-muted">
                          {patient.patientNumber}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium">
                          {patient.hospital}
                        </p>

                        <p className="mt-0.5 text-xs text-muted">
                          {patient.hospitalId}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm">
                        <span>
                          {patient.age !== null ? `${patient.age} yrs` : "—"}
                        </span>

                        <span className="mx-1.5 text-muted">·</span>

                        <span className="text-muted">{patient.gender}</span>
                      </td>

                      <td className="px-5 py-4 text-sm text-muted">
                        {formatDate(patient.registeredOn)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                            patient.status === "Active"
                              ? "bg-[#E8F1EB] text-[#176B55] dark:bg-[#203B30] dark:text-[#70C5A2]"
                              : "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              patient.status === "Active"
                                ? "bg-[#26966D]"
                                : "bg-gray-400"
                            }`}
                          />

                          {patient.status}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <button
                          onClick={() => setSelectedPatient(patient)}
                          aria-label={`View ${patient.name}`}
                          className="rounded-lg p-2 text-muted transition hover:bg-[#E8F1EB] hover:text-[#176B55] dark:hover:bg-[#203B30] dark:hover:text-[#49A887]"
                        >
                          <Eye size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}

                {!isLoading && !loadError && filteredPatients.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-16 text-center">
                      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-background text-muted">
                        <Users size={22} />
                      </div>

                      <p className="text-sm font-semibold">No patients found</p>

                      <p className="mt-1 text-xs text-muted">
                        Try adjusting your search or filters.
                      </p>

                      <button
                        onClick={clearFilters}
                        className="mt-3 text-xs font-semibold text-[#176B55] hover:underline dark:text-[#49A887]"
                      >
                        Clear filters
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col justify-between gap-2 border-t border-border px-5 py-4 text-xs text-muted sm:flex-row sm:items-center">
            <span>
              Displaying {filteredPatients.length} patient
              {filteredPatients.length === 1 ? "" : "s"}
            </span>

            <span>Patient directory · All hospitals</span>
          </div>
        </section>
      </div>

      {/* Patient details modal */}
      {selectedPatient && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[3px]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelectedPatient(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="patient-modal-title"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-border p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#176B55] dark:text-[#49A887]">
                  Patient profile
                </p>

                <h2 id="patient-modal-title" className="mt-1 text-lg font-bold">
                  Patient details
                </h2>
              </div>

              <button
                onClick={() => setSelectedPatient(null)}
                className="rounded-lg p-2 text-muted transition hover:bg-background"
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-5">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F1EB] text-lg font-bold text-[#176B55] dark:bg-[#203B30] dark:text-[#49A887]">
                  {selectedPatient.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </div>

                <div>
                  <h3 className="text-base font-bold">
                    {selectedPatient.name}
                  </h3>

                  <p className="mt-1 font-mono text-xs text-muted">
                    {selectedPatient.patientNumber}
                  </p>

                  <span
                    className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      selectedPatient.status === "Active"
                        ? "bg-[#E8F1EB] text-[#176B55] dark:bg-[#203B30] dark:text-[#70C5A2]"
                        : "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
                    }`}
                  >
                    {selectedPatient.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: UserRound,
                    label: "Age / Gender",
                    value: `${
                      selectedPatient.age !== null
                        ? `${selectedPatient.age} years`
                        : "Age unavailable"
                    } · ${selectedPatient.gender}`,
                  },
                  {
                    icon: Phone,
                    label: "Phone",
                    value: selectedPatient.phone,
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: selectedPatient.email,
                  },
                  {
                    icon: Building2,
                    label: "Registered hospital",
                    value: selectedPatient.hospital,
                  },
                  {
                    icon: CalendarDays,
                    label: "Registration date",
                    value: formatDate(selectedPatient.registeredOn),
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="rounded-xl border border-border bg-background p-3.5"
                    >
                      <div className="mb-2 flex items-center gap-2 text-muted">
                        <Icon size={15} />
                        <span className="text-xs">{item.label}</span>
                      </div>

                      <p className="break-words text-sm font-semibold">
                        {item.value}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  onClick={() => setSelectedPatient(null)}
                  className="rounded-xl bg-[#176B55] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#125642] dark:bg-[#287C61] dark:hover:bg-[#329271]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
