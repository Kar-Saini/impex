"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  ChevronDown,
  ClipboardList,
  FileText,
  Filter,
  Hospital,
  Search,
  ShieldCheck,
  X,
  Eye,
  RefreshCw,
  UserRound,
  ArrowLeft,
} from "lucide-react";

import { getRecords } from "@/app/actions/super-admin/record/getRecords";
import { useRouter } from "next/navigation";

type RecordStatus = "PENDING" | "UNDER_REVIEW" | "COMPLETED" | "CANCELLED";

type MedicalRecord = {
  id: string;
  registrationNumber: string;
  description: string | null;
  recordDate: Date | string;
  status: RecordStatus;
  createdAt: Date | string;
  patient: {
    id: string;
    name: string;
    patientNumber: string;
  };
  hospital: {
    id: string;
    name: string;
    code: string;
  };
  createdBy: {
    name: string;
  };
  documents: {
    id: string;
    type: string;
    fileName: string;
  }[];
};

type HospitalOption = {
  id: string;
  name: string;
  code: string;
};

type PeriodFilter = "ALL" | "WEEK" | "MONTH";

const formatDate = (value: Date | string) =>
  new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const formatStatus = (status: RecordStatus) =>
  status
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());

const statusStyle: Record<RecordStatus, string> = {
  COMPLETED:
    "bg-[#E8F1EB] text-[#176B55] dark:bg-[#1C382D] dark:text-[#75CBA7]",
  PENDING:
    "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
  UNDER_REVIEW:
    "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300",
  CANCELLED: "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300",
};

function getDateKey(value: Date | string) {
  const date = new Date(value);

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function getWeekStart(date: Date) {
  const start = new Date(date);
  const day = start.getDay();

  start.setDate(start.getDate() - (day === 0 ? 6 : day - 1));
  start.setHours(0, 0, 0, 0);

  return start;
}

export default function RecordsPage() {
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [hospitals, setHospitals] = useState<HospitalOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [period, setPeriod] = useState<PeriodFilter>("ALL");
  const [hospitalFilter, setHospitalFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(
    null,
  );

  useEffect(() => {
    async function loadRecords() {
      try {
        setLoading(true);
        setError("");

        const result = await getRecords();

        setRecords(result.records as MedicalRecord[]);
        setHospitals(result.hospitals);
      } catch (err) {
        console.error("Failed to load records:", err);
        setError("Unable to load medical records. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadRecords();
  }, []);

  const filteredRecords = useMemo(() => {
    const now = new Date();
    const weekStart = getWeekStart(now);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    return records.filter((record) => {
      const recordDate = new Date(record.recordDate);
      const query = search.trim().toLowerCase();

      const matchesSearch =
        !query ||
        record.registrationNumber.toLowerCase().includes(query) ||
        record.patient.name.toLowerCase().includes(query) ||
        record.patient.patientNumber.toLowerCase().includes(query) ||
        record.hospital.name.toLowerCase().includes(query);

      const matchesHospital =
        hospitalFilter === "all" || record.hospital.id === hospitalFilter;

      const matchesStatus =
        statusFilter === "all" || record.status === statusFilter;

      const matchesPeriod =
        period === "ALL" ||
        (period === "WEEK" && recordDate >= weekStart) ||
        (period === "MONTH" && recordDate >= monthStart);

      return matchesSearch && matchesHospital && matchesStatus && matchesPeriod;
    });
  }, [records, search, period, hospitalFilter, statusFilter]);

  const groupedRecords = useMemo(() => {
    const groups = new Map<string, MedicalRecord[]>();

    filteredRecords.forEach((record) => {
      const key = getDateKey(record.recordDate);
      const existing = groups.get(key) || [];

      existing.push(record);
      groups.set(key, existing);
    });

    return Array.from(groups.entries()).sort(([a], [b]) => b.localeCompare(a));
  }, [filteredRecords]);

  const completedCount = records.filter(
    (record) => record.status === "COMPLETED",
  ).length;

  const pendingCount = records.filter(
    (record) => record.status === "PENDING",
  ).length;

  const reviewCount = records.filter(
    (record) => record.status === "UNDER_REVIEW",
  ).length;

  const clearFilters = () => {
    setSearch("");
    setPeriod("ALL");
    setHospitalFilter("all");
    setStatusFilter("all");
  };

  const hasFilters =
    period !== "ALL" ||
    hospitalFilter !== "all" ||
    statusFilter !== "all" ||
    search.trim() !== "";

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-7 lg:px-8">
        {/* Header */}
        <button
          onClick={() => router.push("/super-admin")}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-primary"
        >
          <ArrowLeft size={16} />
          Back to dashboard
        </button>
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-muted">
              <Link href="/superadmin" className="hover:text-foreground">
                Platform
              </Link>
              <span>/</span>
              <span>Records</span>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Medical records
            </h1>

            <p className="mt-2 text-sm text-muted">
              Monitor medical records across your entire hospital network.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-xs text-muted">
            <CalendarDays size={15} />
            {new Date().toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </div>
        </div>

        {/* Statistics */}
        <section className="mb-7">
          <div className="mb-4">
            <h2 className="text-sm font-semibold">Records overview</h2>
            <p className="mt-1 text-xs text-muted">
              Platform-wide record statistics
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                label: "Total records",
                value: records.length,
                icon: ClipboardList,
              },
              {
                label: "Completed",
                value: completedCount,
                icon: ShieldCheck,
              },
              {
                label: "Pending",
                value: pendingCount,
                icon: FileText,
              },
              {
                label: "Under review",
                value: reviewCount,
                icon: CalendarDays,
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
                    {loading ? "—" : stat.value.toLocaleString("en-IN")}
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
                placeholder="Search patient name, patient number or record number..."
                className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-[#176B55] focus:ring-2 focus:ring-[#176B55]/10"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <div className="flex h-10 items-center gap-1 rounded-lg border border-border bg-background p-1">
                {[
                  { label: "All time", value: "ALL" },
                  { label: "This week", value: "WEEK" },
                  { label: "This month", value: "MONTH" },
                ].map((item) => (
                  <button
                    key={item.value}
                    onClick={() => setPeriod(item.value as PeriodFilter)}
                    className={`h-full rounded-md px-3 text-[11px] font-medium transition ${
                      period === item.value
                        ? "bg-[#E8F1EB] text-[#176B55] dark:bg-[#1C382D] dark:text-[#75CBA7]"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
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
                  className={showFilters ? "rotate-180" : ""}
                />
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-2">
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
                  Record status
                </label>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-10 w-full rounded-lg border border-border bg-background px-3 text-xs outline-none focus:border-[#176B55]"
                >
                  <option value="all">All statuses</option>
                  <option value="PENDING">Pending</option>
                  <option value="UNDER_REVIEW">Under review</option>
                  <option value="COMPLETED">Completed</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </div>

              <div className="sm:col-span-2">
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

        {/* Records list */}
        <section className="rounded-xl border border-border bg-surface">
          <div className="flex flex-col justify-between gap-2 border-b border-border px-5 py-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-sm font-semibold">Record directory</h2>
              <p className="mt-1 text-xs text-muted">
                Showing {filteredRecords.length} of {records.length} records
              </p>
            </div>

            <span className="text-xs text-muted">
              Sorted by record date, newest first
            </span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-2 px-5 py-16 text-sm text-muted">
              <RefreshCw size={16} className="animate-spin" />
              Loading records...
            </div>
          ) : error ? (
            <div className="px-5 py-16 text-center">
              <p className="text-sm font-medium">{error}</p>
            </div>
          ) : filteredRecords.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <ClipboardList size={28} className="mx-auto text-muted" />
              <p className="mt-3 text-sm font-medium">No records found</p>
              <p className="mt-1 text-xs text-muted">
                Try changing your search or filters.
              </p>

              <button
                onClick={clearFilters}
                className="mt-4 text-xs font-medium text-[#176B55] hover:underline dark:text-[#49A887]"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {groupedRecords.map(([dateKey, dayRecords]) => (
                <div key={dateKey}>
                  {/* Date group heading */}
                  <div className="flex items-center justify-between bg-background/60 px-5 py-3">
                    <div className="flex items-center gap-2">
                      <CalendarDays
                        size={15}
                        className="text-primary dark:text-accent"
                      />
                      <span className="text-xs font-semibold">
                        {formatDate(dayRecords[0].recordDate)}
                      </span>
                    </div>

                    <span className="text-[10px] text-muted">
                      {dayRecords.length}{" "}
                      {dayRecords.length === 1 ? "record" : "records"}
                    </span>
                  </div>

                  {/* Records for this date */}
                  <div className="divide-y divide-border">
                    {dayRecords.map((record) => (
                      <div
                        key={record.id}
                        className="flex flex-col gap-4 px-5 py-4 transition hover:bg-background/50 lg:flex-row lg:items-center"
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F1EB] text-[#176B55] dark:bg-[#1C382D] dark:text-[#49A887]">
                            <FileText size={18} />
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold">
                              {record.registrationNumber}
                            </p>

                            <p className="mt-1 truncate text-[11px] text-muted">
                              {record.description || "No description provided"}
                            </p>
                          </div>
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <UserRound
                              size={14}
                              className="shrink-0 text-muted"
                            />
                            <p className="truncate text-xs font-medium">
                              {record.patient.name}
                            </p>
                          </div>

                          <p className="ml-5 mt-1 text-[10px] text-muted">
                            {record.patient.patientNumber}
                          </p>
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <Hospital
                              size={14}
                              className="shrink-0 text-muted"
                            />
                            <p className="truncate text-xs">
                              {record.hospital.name}
                            </p>
                          </div>

                          <p className="ml-5 mt-1 text-[10px] text-muted">
                            {record.hospital.code}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-4 lg:w-44">
                          <div className="flex flex-col gap-1">
                            <span
                              className={`inline-flex w-fit rounded-full px-2.5 py-1 text-[10px] font-medium ${statusStyle[record.status]}`}
                            >
                              {formatStatus(record.status)}
                            </span>

                            <span className="text-[10px] text-muted">
                              {record.documents.length}{" "}
                              {record.documents.length === 1
                                ? "document"
                                : "documents"}
                            </span>
                          </div>

                          <button
                            onClick={() => setSelectedRecord(record)}
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border px-2.5 text-[11px] font-medium transition hover:border-[#176B55]/40 hover:bg-[#E8F1EB] hover:text-[#176B55] dark:hover:bg-[#1C382D] dark:hover:text-[#75CBA7]"
                          >
                            <Eye size={13} />
                            View
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-col justify-between gap-2 border-t border-border px-5 py-3 text-xs text-muted sm:flex-row sm:items-center">
            <span>{filteredRecords.length} records displayed</span>
            <span>Platform-wide record directory</span>
          </div>
        </section>

        <footer className="mt-9 flex flex-col justify-between gap-2 border-t border-border py-5 text-[11px] text-muted sm:flex-row">
          <span>IMPEX Platform Administration</span>
          <span>Medical records management</span>
        </footer>
      </div>

      {/* Record details */}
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

                <p className="mt-1 text-xs text-muted">
                  {selectedRecord.registrationNumber}
                </p>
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
                ["Patient", selectedRecord.patient.name],
                ["Patient number", selectedRecord.patient.patientNumber],
                ["Hospital", selectedRecord.hospital.name],
                ["Record number", selectedRecord.registrationNumber],
                ["Record date", formatDate(selectedRecord.recordDate)],
                ["Status", formatStatus(selectedRecord.status)],
                ["Created by", selectedRecord.createdBy.name],
                ["Created on", formatDate(selectedRecord.createdAt)],
                ["Documents", String(selectedRecord.documents.length)],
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

            {selectedRecord.description && (
              <div className="mt-4 rounded-lg bg-background p-3">
                <p className="mb-1 text-[11px] font-semibold">Description</p>
                <p className="text-xs leading-5 text-muted">
                  {selectedRecord.description}
                </p>
              </div>
            )}

            {selectedRecord.documents.length > 0 && (
              <div className="mt-5">
                <p className="mb-2 text-xs font-semibold">Attached documents</p>

                <div className="space-y-2">
                  {selectedRecord.documents.map((document) => (
                    <div
                      key={document.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background p-3"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <FileText size={15} className="shrink-0 text-muted" />
                        <span className="truncate text-xs">
                          {document.fileName}
                        </span>
                      </div>

                      <span className="shrink-0 text-[10px] text-muted">
                        {document.type.replaceAll("_", " ")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-5 rounded-lg bg-background p-3">
              <p className="text-[11px] leading-5 text-muted">
                This view displays record metadata and document names only.
                Access to the underlying medical files should be separately
                authorized.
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
