"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Activity,
  ShieldCheck,
  Users,
  Building2,
  FileText,
  LogIn,
  Settings,
  Eye,
  X,
  Clock3,
  ChevronDown,
  Filter,
  UserRound,
} from "lucide-react";
import { getAuditLogs } from "@/app/actions/super-admin/log/getAuditLogs";

type AuditData = Awaited<ReturnType<typeof getAuditLogs>>;
type AuditLog = AuditData["logs"][number];
type Hospital = AuditData["hospitals"][number];

const categories = [
  "AUTHENTICATION",
  "HOSPITAL",
  "ADMINISTRATOR",
  "PATIENT",
  "MEDICAL_RECORD",
  "DOCUMENT",
  "INVOICE",
  "PAYMENT",
  "SYSTEM",
] as const;

const statuses = ["SUCCESS", "WARNING", "FAILED"] as const;

function formatLabel(value: string) {
  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function formatDateTime(value: Date | string) {
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getCategoryIcon(category: string) {
  switch (category) {
    case "AUTHENTICATION":
      return LogIn;
    case "HOSPITAL":
      return Building2;
    case "ADMINISTRATOR":
      return Users;
    case "PATIENT":
      return UserRound;
    case "MEDICAL_RECORD":
    case "DOCUMENT":
      return FileText;
    default:
      return Settings;
  }
}

function getStatusClasses(status: string) {
  switch (status) {
    case "SUCCESS":
      return "bg-[#E8F1EB] text-[#176B55] dark:bg-[#203B30] dark:text-[#70C5A2]";
    case "WARNING":
      return "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300";
    case "FAILED":
      return "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300";
    default:
      return "bg-background text-muted";
  }
}

export default function LogsPage() {
  const router = useRouter();

  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [hospitalFilter, setHospitalFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);

  useEffect(() => {
    async function loadLogs() {
      try {
        const result = await getAuditLogs();
        setLogs(result.logs);
        setHospitals(result.hospitals);
      } catch {
        setError("Unable to load activity logs. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadLogs();
  }, []);

  const filteredLogs = useMemo(() => {
    const query = search.toLowerCase().trim();

    return logs.filter((log) => {
      const actorName = log.actorName || log.actor?.name || "Unknown user";
      const hospitalName = log.hospital?.name || "Platform";

      const matchesSearch =
        !query ||
        log.id.toLowerCase().includes(query) ||
        log.action.toLowerCase().includes(query) ||
        (log.description || "").toLowerCase().includes(query) ||
        actorName.toLowerCase().includes(query) ||
        (log.actor?.email || "").toLowerCase().includes(query) ||
        hospitalName.toLowerCase().includes(query);

      const matchesCategory =
        categoryFilter === "ALL" || log.category === categoryFilter;

      const matchesHospital =
        hospitalFilter === "ALL" ||
        (hospitalFilter === "PLATFORM"
          ? !log.hospitalId
          : log.hospitalId === hospitalFilter);

      const matchesStatus =
        statusFilter === "ALL" || log.status === statusFilter;

      const matchesDate =
        !dateFilter ||
        new Date(log.createdAt).toLocaleDateString("en-CA") === dateFilter;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesHospital &&
        matchesStatus &&
        matchesDate
      );
    });
  }, [logs, search, categoryFilter, hospitalFilter, statusFilter, dateFilter]);

  const successCount = logs.filter((log) => log.status === "SUCCESS").length;
  const failedCount = logs.filter((log) => log.status === "FAILED").length;
  const warningCount = logs.filter((log) => log.status === "WARNING").length;

  const clearFilters = () => {
    setSearch("");
    setCategoryFilter("ALL");
    setHospitalFilter("ALL");
    setStatusFilter("ALL");
    setDateFilter("");
  };

  const hasFilters =
    search ||
    categoryFilter !== "ALL" ||
    hospitalFilter !== "ALL" ||
    statusFilter !== "ALL" ||
    dateFilter;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 lg:px-10">
        <div className="mb-8">
          <button
            onClick={() => router.push("/superadmin")}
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
                Activity logs
              </h1>
              <p className="mt-2 text-sm text-muted">
                Monitor platform activity, user actions and security events.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-muted">
              <ShieldCheck
                size={17}
                className="text-[#176B55] dark:text-[#49A887]"
              />
              Audit trail
            </div>
          </div>
        </div>

        <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Total events",
              value: logs.length,
              icon: Activity,
              description: "Recorded activity",
            },
            {
              label: "Successful events",
              value: successCount,
              icon: ShieldCheck,
              description: "Completed actions",
            },
            {
              label: "Failed events",
              value: failedCount,
              icon: LogIn,
              description: "Unsuccessful actions",
            },
            {
              label: "Warnings",
              value: warningCount,
              icon: Filter,
              description: "Events requiring attention",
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

        <section className="overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="border-b border-border p-5 sm:p-6">
            <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-base font-bold">Activity history</h2>
                <p className="mt-1 text-xs text-muted">
                  Review events recorded across the platform.
                </p>
              </div>
              <span className="text-xs font-medium text-muted">
                Showing {filteredLogs.length} of {logs.length} events
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="relative">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="h-11 w-full appearance-none rounded-xl border border-border bg-background px-3 pr-9 text-sm outline-none focus:border-[#176B55] dark:focus:border-[#49A887]"
                >
                  <option value="ALL">All categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {formatLabel(category)}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                />
              </div>

              <div className="relative">
                <select
                  value={hospitalFilter}
                  onChange={(e) => setHospitalFilter(e.target.value)}
                  className="h-11 w-full appearance-none rounded-xl border border-border bg-background px-3 pr-9 text-sm outline-none focus:border-[#176B55] dark:focus:border-[#49A887]"
                >
                  <option value="ALL">All hospitals</option>
                  <option value="PLATFORM">Platform</option>
                  {hospitals.map((hospital) => (
                    <option key={hospital.id} value={hospital.id}>
                      {hospital.name}
                    </option>
                  ))}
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
                  <option value="ALL">All statuses</option>
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {formatLabel(status)}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                />
              </div>

              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                aria-label="Filter by date"
                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-[#176B55] dark:focus:border-[#49A887]"
              />
            </div>

            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search event, actor, hospital or ID..."
                className="h-11 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-[#176B55] dark:focus:border-[#49A887]"
              />

              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="shrink-0 text-xs font-semibold text-[#176B55] hover:underline dark:text-[#49A887]"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead>
                <tr className="border-b border-border bg-background/70">
                  {[
                    "Event",
                    "Category",
                    "Actor",
                    "Hospital",
                    "Date & time",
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
                {loading ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-5 py-16 text-center text-sm text-muted"
                    >
                      Loading activity logs...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-5 py-16 text-center text-sm text-red-600"
                    >
                      {error}
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => {
                    const Icon = getCategoryIcon(log.category);
                    const actorName =
                      log.actorName || log.actor?.name || "Unknown user";
                    const hospitalName = log.hospital?.name || "Platform";

                    return (
                      <tr
                        key={log.id}
                        className="transition hover:bg-background/60"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-start gap-3">
                            <div className="mt-0.5 rounded-lg bg-[#E8F1EB] p-2 text-[#176B55] dark:bg-[#203B30] dark:text-[#49A887]">
                              <Icon size={16} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold">
                                {log.action}
                              </p>
                              <p className="mt-1 font-mono text-[11px] text-muted">
                                {log.id}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4 text-xs font-medium text-muted">
                          {formatLabel(log.category)}
                        </td>

                        <td className="px-5 py-4">
                          <p className="text-sm font-medium">{actorName}</p>
                          <p className="mt-1 text-[11px] text-muted">
                            {log.actorRole
                              ? formatLabel(log.actorRole)
                              : "Unknown role"}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <p className="text-sm font-medium">{hospitalName}</p>
                          <p className="mt-1 text-[11px] text-muted">
                            {log.hospital?.code || "Platform event"}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2 text-sm text-muted">
                            <Clock3 size={14} />
                            {formatDateTime(log.createdAt)}
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusClasses(log.status)}`}
                          >
                            {formatLabel(log.status)}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-right">
                          <button
                            onClick={() => setSelectedLog(log)}
                            aria-label={`View event ${log.id}`}
                            className="rounded-lg p-2 text-muted transition hover:bg-[#E8F1EB] hover:text-[#176B55] dark:hover:bg-[#203B30] dark:hover:text-[#49A887]"
                          >
                            <Eye size={17} />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}

                {!loading && !error && filteredLogs.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-16 text-center">
                      <Activity size={22} className="mx-auto mb-3 text-muted" />
                      <p className="text-sm font-semibold">No activity found</p>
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
              Displaying {filteredLogs.length} event
              {filteredLogs.length === 1 ? "" : "s"}
            </span>
            <span>Platform audit trail</span>
          </div>
        </section>

        <div className="mt-6 flex items-start gap-2 rounded-xl border border-border bg-surface p-4 text-xs leading-relaxed text-muted">
          <ShieldCheck size={15} className="mt-0.5 shrink-0" />
          <p>
            Audit logs should be server-generated and append-only. Avoid
            recording passwords, tokens or unnecessary patient information.
          </p>
        </div>
      </div>

      {selectedLog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[3px]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelectedLog(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="log-modal-title"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-border p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#176B55] dark:text-[#49A887]">
                  Audit event
                </p>
                <h2 id="log-modal-title" className="mt-1 text-lg font-bold">
                  Event details
                </h2>
              </div>
              <button
                onClick={() => setSelectedLog(null)}
                className="rounded-lg p-2 text-muted transition hover:bg-background"
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <div className="max-h-[75vh] overflow-y-auto p-5">
              <div className="mb-5 flex items-start gap-3">
                <div className="rounded-xl bg-[#E8F1EB] p-3 text-[#176B55] dark:bg-[#203B30] dark:text-[#49A887]">
                  {(() => {
                    const Icon = getCategoryIcon(selectedLog.category);
                    return <Icon size={21} />;
                  })()}
                </div>
                <div>
                  <h3 className="text-base font-bold">{selectedLog.action}</h3>
                  <p className="mt-1 break-all text-xs text-muted">
                    {selectedLog.id}
                  </p>
                  <span
                    className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${getStatusClasses(selectedLog.status)}`}
                  >
                    {formatLabel(selectedLog.status)}
                  </span>
                </div>
              </div>

              <div className="mb-4 rounded-xl border border-border bg-background p-4">
                <p className="text-xs font-medium text-muted">Description</p>
                <p className="mt-1.5 text-sm leading-relaxed">
                  {selectedLog.description || "No description provided."}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  ["Category", formatLabel(selectedLog.category)],
                  [
                    "Actor",
                    selectedLog.actorName ||
                      selectedLog.actor?.name ||
                      "Unknown user",
                  ],
                  [
                    "Role",
                    selectedLog.actorRole
                      ? formatLabel(selectedLog.actorRole)
                      : "Unknown",
                  ],
                  ["Hospital", selectedLog.hospital?.name || "Platform"],
                  ["Hospital ID", selectedLog.hospitalId || "—"],
                  ["IP address", selectedLog.ipAddress || "Not recorded"],
                  ["Entity type", selectedLog.entityType || "—"],
                  ["Entity ID", selectedLog.entityId || "—"],
                  ["Timestamp", formatDateTime(selectedLog.createdAt)],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-border bg-background p-3.5"
                  >
                    <p className="text-xs text-muted">{label}</p>
                    <p className="mt-1 break-words text-sm font-semibold">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              {selectedLog.userAgent && (
                <div className="mt-3 rounded-xl border border-border bg-background p-3.5">
                  <p className="text-xs text-muted">User agent</p>
                  <p className="mt-1 break-words text-xs">
                    {selectedLog.userAgent}
                  </p>
                </div>
              )}

              <div className="mt-5 flex justify-end">
                <button
                  onClick={() => setSelectedLog(null)}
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
