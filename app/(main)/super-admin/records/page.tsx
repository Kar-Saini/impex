"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  ClipboardList,
  Download,
  Eye,
  FileText,
  Filter,
  FlaskConical,
  Plus,
  Search,
  Stethoscope,
  X,
} from "lucide-react";

type RecordStatus = "Completed" | "Pending" | "Under review";

type MedicalRecord = {
  id: string;
  patient: string;
  patientId: string;
  hospital: string;
  hospitalId: string;
  type: string;
  doctor: string;
  date: string;
  status: RecordStatus;
};

const initialRecords: MedicalRecord[] = [
  {
    id: "REC-2026-0842",
    patient: "Rahul Sharma",
    patientId: "PAT-00124",
    hospital: "Apollo Hospital",
    hospitalId: "H001",
    type: "Consultation",
    doctor: "Dr. Ananya Rao",
    date: "2026-12-07",
    status: "Completed",
  },
  {
    id: "REC-2026-0841",
    patient: "Priya Mehta",
    patientId: "PAT-00125",
    hospital: "City Care Medical",
    hospitalId: "H002",
    type: "Lab report",
    doctor: "Dr. Vikram Shah",
    date: "2026-12-07",
    status: "Pending",
  },
  {
    id: "REC-2026-0840",
    patient: "Amit Verma",
    patientId: "PAT-00126",
    hospital: "Sunrise Multispeciality",
    hospitalId: "H003",
    type: "Prescription",
    doctor: "Dr. Meera Nair",
    date: "2026-12-06",
    status: "Completed",
  },
  {
    id: "REC-2026-0839",
    patient: "Neha Kapoor",
    patientId: "PAT-00127",
    hospital: "Apollo Hospital",
    hospitalId: "H001",
    type: "Discharge",
    doctor: "Dr. Ananya Rao",
    date: "2026-12-06",
    status: "Completed",
  },
  {
    id: "REC-2026-0838",
    patient: "Arjun Patel",
    patientId: "PAT-00128",
    hospital: "Green Valley Hospital",
    hospitalId: "H004",
    type: "Lab report",
    doctor: "Dr. Karan Reddy",
    date: "2026-12-05",
    status: "Under review",
  },
  {
    id: "REC-2026-0837",
    patient: "Meera Joshi",
    patientId: "PAT-00129",
    hospital: "City Care Medical",
    hospitalId: "H002",
    type: "Consultation",
    doctor: "Dr. Vikram Shah",
    date: "2026-12-05",
    status: "Completed",
  },
  {
    id: "REC-2026-0836",
    patient: "Karan Malhotra",
    patientId: "PAT-00130",
    hospital: "Sunrise Multispeciality",
    hospitalId: "H003",
    type: "Prescription",
    doctor: "Dr. Meera Nair",
    date: "2026-12-04",
    status: "Pending",
  },
  {
    id: "REC-2026-0835",
    patient: "Sneha Kulkarni",
    patientId: "PAT-00131",
    hospital: "Apollo Hospital",
    hospitalId: "H001",
    type: "Lab report",
    doctor: "Dr. Ananya Rao",
    date: "2026-12-03",
    status: "Completed",
  },
];

const hospitals = [
  { id: "H001", name: "Apollo Hospital" },
  { id: "H002", name: "City Care Medical" },
  { id: "H003", name: "Sunrise Multispeciality" },
  { id: "H004", name: "Green Valley Hospital" },
];

const recordTypes = ["Consultation", "Lab report", "Prescription", "Discharge"];

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export default function RecordsPage() {
  const [records] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [hospitalFilter, setHospitalFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(
    null,
  );
  const [showFilters, setShowFilters] = useState(false);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const query = search.toLowerCase();

      const matchesSearch =
        record.id.toLowerCase().includes(query) ||
        record.patient.toLowerCase().includes(query) ||
        record.patientId.toLowerCase().includes(query) ||
        record.hospital.toLowerCase().includes(query);

      const matchesHospital =
        hospitalFilter === "all" || record.hospitalId === hospitalFilter;

      const matchesType = typeFilter === "all" || record.type === typeFilter;

      const matchesStatus =
        statusFilter === "all" || record.status.toLowerCase() === statusFilter;

      const matchesFrom = !dateFrom || record.date >= dateFrom;

      const matchesTo = !dateTo || record.date <= dateTo;

      return (
        matchesSearch &&
        matchesHospital &&
        matchesType &&
        matchesStatus &&
        matchesFrom &&
        matchesTo
      );
    });
  }, [
    records,
    search,
    hospitalFilter,
    typeFilter,
    statusFilter,
    dateFrom,
    dateTo,
  ]);

  const completedCount = records.filter(
    (record) => record.status === "Completed",
  ).length;

  const pendingCount = records.filter(
    (record) => record.status === "Pending",
  ).length;

  const labCount = records.filter(
    (record) => record.type === "Lab report",
  ).length;

  const clearFilters = () => {
    setSearch("");
    setHospitalFilter("all");
    setTypeFilter("all");
    setStatusFilter("all");
    setDateFrom("");
    setDateTo("");
  };

  const hasFilters =
    hospitalFilter !== "all" ||
    typeFilter !== "all" ||
    statusFilter !== "all" ||
    dateFrom !== "" ||
    dateTo !== "";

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
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-muted">
              <Link href="/super-admin" className="hover:text-foreground">
                Platform
              </Link>
              <span>/</span>
              <span>Records</span>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Medical records
            </h1>

            <p className="mt-2 text-sm text-muted">
              View and monitor medical records across your hospital network.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-xs text-muted sm:flex">
              <CalendarDays size={14} />
              {date}
            </span>
          </div>
        </div>

        {/* Statistics */}
        <section className="mb-7">
          <div className="mb-4">
            <h2 className="text-sm font-semibold">Records overview</h2>
            <p className="mt-1 text-xs text-muted">
              Summary of medical records across all hospitals
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                label: "Total records",
                value: records.length.toLocaleString("en-IN"),
                icon: ClipboardList,
              },
              {
                label: "Completed",
                value: completedCount.toLocaleString("en-IN"),
                icon: FileText,
              },
              {
                label: "Pending",
                value: pendingCount.toLocaleString("en-IN"),
                icon: CalendarDays,
              },
              {
                label: "Lab reports",
                value: labCount.toLocaleString("en-IN"),
                icon: FlaskConical,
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
          </div>
        </section>

        {/* Search and filters */}
        <section className="mb-5 rounded-xl border border-border bg-surface p-4">
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search record ID, patient or hospital..."
                className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-[#176B55] focus:ring-2 focus:ring-[#176B55]/10"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-medium transition ${
                showFilters || hasFilters
                  ? "border-[#176B55]/40 bg-[#E8F1EB] text-[#176B55] dark:border-[#49A887]/40 dark:bg-[#1C382D] dark:text-[#75CBA7]"
                  : "border-border hover:bg-background"
              }`}
            >
              <Filter size={15} />
              Filters
              <ChevronDown
                size={14}
                className={`transition ${showFilters ? "rotate-180" : ""}`}
              />
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-2 xl:grid-cols-5">
              <div>
                <label className="mb-2 block text-[11px] font-semibold text-muted">
                  Hospital
                </label>
                <select
                  value={hospitalFilter}
                  onChange={(e) => setHospitalFilter(e.target.value)}
                  className="h-10 w-full rounded-lg border border-border bg-background px-3 text-xs outline-none focus:border-[#176B55]"
                >
                  <option value="all">All hospitals</option>
                  {hospitals.map((hospital) => (
                    <option key={hospital.id} value={hospital.id}>
                      {hospital.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-[11px] font-semibold text-muted">
                  Record type
                </label>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="h-10 w-full rounded-lg border border-border bg-background px-3 text-xs outline-none focus:border-[#176B55]"
                >
                  <option value="all">All record types</option>
                  {recordTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-[11px] font-semibold text-muted">
                  Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-10 w-full rounded-lg border border-border bg-background px-3 text-xs outline-none focus:border-[#176B55]"
                >
                  <option value="all">All statuses</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                  <option value="under review">Under review</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-[11px] font-semibold text-muted">
                  From date
                </label>
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="h-10 w-full rounded-lg border border-border bg-background px-3 text-xs outline-none focus:border-[#176B55]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[11px] font-semibold text-muted">
                  To date
                </label>
                <input
                  type="date"
                  value={dateTo}
                  min={dateFrom || undefined}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="h-10 w-full rounded-lg border border-border bg-background px-3 text-xs outline-none focus:border-[#176B55]"
                />
              </div>

              <div className="flex items-end sm:col-span-2 xl:col-span-5">
                <button
                  onClick={clearFilters}
                  className="inline-flex h-9 items-center gap-2 text-xs font-medium text-muted transition hover:text-foreground"
                >
                  <X size={14} />
                  Clear all filters
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Records table */}
        <section className="overflow-hidden rounded-xl border border-border bg-surface">
          <div className="flex flex-col justify-between gap-2 border-b border-border px-5 py-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-sm font-semibold">All records</h2>
              <p className="mt-1 text-xs text-muted">
                Showing {filteredRecords.length} of {records.length} records
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="border-b border-border bg-background/70">
                  {[
                    "Record",
                    "Patient",
                    "Hospital",
                    "Record type",
                    "Date",
                    "Status",
                    "Action",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="whitespace-nowrap px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-muted"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {filteredRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="transition hover:bg-background/70"
                  >
                    <td className="whitespace-nowrap px-5 py-4">
                      <p className="text-xs font-semibold">{record.id}</p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <p className="text-xs font-medium">{record.patient}</p>
                      <p className="mt-1 text-[10px] text-muted">
                        {record.patientId}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <p className="text-xs">{record.hospital}</p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <span className="inline-flex items-center gap-2 text-xs text-muted">
                        {record.type === "Consultation" ? (
                          <Stethoscope size={14} />
                        ) : record.type === "Lab report" ? (
                          <FlaskConical size={14} />
                        ) : (
                          <FileText size={14} />
                        )}
                        {record.type}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-xs text-muted">
                      {formatDate(record.date)}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${
                          record.status === "Completed"
                            ? "bg-[#E8F1EB] text-[#176B55] dark:bg-[#1C382D] dark:text-[#75CBA7]"
                            : record.status === "Pending"
                              ? "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                              : "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300"
                        }`}
                      >
                        {record.status}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <button
                        onClick={() => setSelectedRecord(record)}
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border px-2.5 text-[11px] font-medium transition hover:border-[#176B55]/40 hover:bg-[#E8F1EB] hover:text-[#176B55] dark:hover:bg-[#1C382D] dark:hover:text-[#75CBA7]"
                      >
                        <Eye size={13} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredRecords.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-16 text-center">
                      <ClipboardList size={28} className="mx-auto text-muted" />
                      <p className="mt-3 text-sm font-medium">
                        No records found
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        Try changing your search or filters.
                      </p>
                      <button
                        onClick={clearFilters}
                        className="mt-4 text-xs font-medium text-[#176B55] hover:underline dark:text-[#49A887]"
                      >
                        Clear filters
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col justify-between gap-2 border-t border-border px-5 py-3 text-xs text-muted sm:flex-row sm:items-center">
            <span>{filteredRecords.length} records displayed</span>
            <span>Platform-wide record directory</span>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-9 flex flex-col justify-between gap-2 border-t border-border py-5 text-[11px] text-muted sm:flex-row">
          <span>IMPEX Platform Administration</span>
          <span>Medical records management</span>
        </footer>
      </div>

      {/* Record details modal */}
      {selectedRecord && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4 py-6 backdrop-blur-[2px]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelectedRecord(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="record-detail-title"
            className="w-full max-w-lg rounded-2xl border border-border bg-surface p-6 shadow-2xl"
          >
            <div className="mb-6 flex items-start justify-between">
              <div>
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F1EB] text-[#176B55] dark:bg-[#1C382D] dark:text-[#49A887]">
                  <FileText size={19} />
                </div>
                <h2 id="record-detail-title" className="text-lg font-semibold">
                  Record details
                </h2>
                <p className="mt-1 text-xs text-muted">{selectedRecord.id}</p>
              </div>

              <button
                onClick={() => setSelectedRecord(null)}
                aria-label="Close dialog"
                className="rounded-lg p-2 text-muted transition hover:bg-background hover:text-foreground"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              {[
                ["Patient", selectedRecord.patient],
                ["Patient ID", selectedRecord.patientId],
                ["Hospital", selectedRecord.hospital],
                ["Record type", selectedRecord.type],
                ["Attending doctor", selectedRecord.doctor],
                ["Record date", formatDate(selectedRecord.date)],
                ["Status", selectedRecord.status],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 border-b border-border pb-3 last:border-0"
                >
                  <span className="text-xs text-muted">{label}</span>
                  <span className="text-right text-xs font-medium">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-lg bg-background p-3">
              <p className="text-[11px] leading-5 text-muted">
                This preview displays record metadata only. Access to the
                underlying medical document requires appropriate authorization.
              </p>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setSelectedRecord(null)}
                className="h-10 rounded-lg bg-[#176B55] px-5 text-xs font-medium text-white transition hover:bg-[#125642]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
