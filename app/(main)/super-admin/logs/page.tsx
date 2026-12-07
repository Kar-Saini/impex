"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Search,
  Activity,
  ShieldCheck,
  Users,
  Building2,
  FileText,
  LogIn,
  Settings,
  Eye,
  X,
  CalendarDays,
  Clock3,
  ChevronDown,
  Filter,
  UserRound,
} from "lucide-react";

type LogCategory =
  | "Authentication"
  | "Hospital"
  | "Administrator"
  | "Patient"
  | "Medical record"
  | "System";

type LogStatus = "Success" | "Warning" | "Failed";

type ActivityLog = {
  id: string;
  action: string;
  description: string;
  category: LogCategory;
  actor: string;
  actorRole: string;
  hospital: string;
  hospitalId: string;
  timestamp: string;
  status: LogStatus;
  ipAddress: string;
};

const initialLogs: ActivityLog[] = [
  {
    id: "LOG-9001",
    action: "Hospital created",
    description: "A new hospital was added to the IMPEX platform.",
    category: "Hospital",
    actor: "Super Admin",
    actorRole: "SUPER_ADMIN",
    hospital: "Apollo Hospital",
    hospitalId: "HSP-001",
    timestamp: "2026-12-07T09:42:00",
    status: "Success",
    ipAddress: "192.0.2.10",
  },
  {
    id: "LOG-9002",
    action: "Administrator added",
    description: "A hospital administrator account was created.",
    category: "Administrator",
    actor: "Super Admin",
    actorRole: "SUPER_ADMIN",
    hospital: "City Care Medical",
    hospitalId: "HSP-002",
    timestamp: "2026-12-07T09:18:00",
    status: "Success",
    ipAddress: "192.0.2.11",
  },
  {
    id: "LOG-9003",
    action: "User login",
    description: "A hospital administrator signed in successfully.",
    category: "Authentication",
    actor: "Hospital Admin",
    actorRole: "HOSPITAL_ADMIN",
    hospital: "Apollo Hospital",
    hospitalId: "HSP-001",
    timestamp: "2026-12-07T08:55:00",
    status: "Success",
    ipAddress: "192.0.2.12",
  },
  {
    id: "LOG-9004",
    action: "Patient registered",
    description: "A new patient profile was registered.",
    category: "Patient",
    actor: "Hospital Admin",
    actorRole: "HOSPITAL_ADMIN",
    hospital: "Sunrise Multispeciality",
    hospitalId: "HSP-003",
    timestamp: "2026-12-06T16:30:00",
    status: "Success",
    ipAddress: "192.0.2.13",
  },
  {
    id: "LOG-9005",
    action: "Medical record uploaded",
    description: "A medical record was uploaded to a patient profile.",
    category: "Medical record",
    actor: "Hospital Admin",
    actorRole: "HOSPITAL_ADMIN",
    hospital: "Green Valley Hospital",
    hospitalId: "HSP-004",
    timestamp: "2026-12-06T15:12:00",
    status: "Success",
    ipAddress: "192.0.2.14",
  },
  {
    id: "LOG-9006",
    action: "Failed login attempt",
    description: "An authentication attempt was unsuccessful.",
    category: "Authentication",
    actor: "Unknown user",
    actorRole: "UNKNOWN",
    hospital: "City Care Medical",
    hospitalId: "HSP-002",
    timestamp: "2026-12-06T13:45:00",
    status: "Failed",
    ipAddress: "192.0.2.15",
  },
  {
    id: "LOG-9007",
    action: "Hospital status changed",
    description: "Hospital status was changed to inactive.",
    category: "Hospital",
    actor: "Super Admin",
    actorRole: "SUPER_ADMIN",
    hospital: "Lifeline Healthcare",
    hospitalId: "HSP-005",
    timestamp: "2026-12-06T11:20:00",
    status: "Warning",
    ipAddress: "192.0.2.16",
  },
  {
    id: "LOG-9008",
    action: "Administrator deactivated",
    description: "An administrator account was deactivated.",
    category: "Administrator",
    actor: "Super Admin",
    actorRole: "SUPER_ADMIN",
    hospital: "Apollo Hospital",
    hospitalId: "HSP-001",
    timestamp: "2026-12-05T17:05:00",
    status: "Success",
    ipAddress: "192.0.2.17",
  },
  {
    id: "LOG-9009",
    action: "Record accessed",
    description: "A medical record was viewed by an authorized user.",
    category: "Medical record",
    actor: "Hospital Admin",
    actorRole: "HOSPITAL_ADMIN",
    hospital: "City Care Medical",
    hospitalId: "HSP-002",
    timestamp: "2026-12-05T14:22:00",
    status: "Success",
    ipAddress: "192.0.2.18",
  },
  {
    id: "LOG-9010",
    action: "System configuration updated",
    description: "A platform configuration setting was modified.",
    category: "System",
    actor: "Super Admin",
    actorRole: "SUPER_ADMIN",
    hospital: "Platform",
    hospitalId: "PLATFORM",
    timestamp: "2026-12-05T10:10:00",
    status: "Success",
    ipAddress: "192.0.2.19",
  },
];

const hospitals = [
  "Apollo Hospital",
  "City Care Medical",
  "Sunrise Multispeciality",
  "Green Valley Hospital",
  "Lifeline Healthcare",
];

function formatDateTime(value: string) {
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getCategoryIcon(category: LogCategory) {
  switch (category) {
    case "Authentication":
      return LogIn;
    case "Hospital":
      return Building2;
    case "Administrator":
      return Users;
    case "Patient":
      return UserRound;
    case "Medical record":
      return FileText;
    default:
      return Settings;
  }
}

function getStatusClasses(status: LogStatus) {
  switch (status) {
    case "Success":
      return "bg-[#E8F1EB] text-[#176B55] dark:bg-[#203B30] dark:text-[#70C5A2]";
    case "Warning":
      return "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300";
    case "Failed":
      return "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300";
  }
}

export default function LogsPage() {
  const router = useRouter();

  const [logs] = useState<ActivityLog[]>(initialLogs);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All categories");
  const [hospitalFilter, setHospitalFilter] = useState("All hospitals");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedLog, setSelectedLog] = useState<ActivityLog | null>(null);

  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        !query ||
        log.id.toLowerCase().includes(query) ||
        log.action.toLowerCase().includes(query) ||
        log.description.toLowerCase().includes(query) ||
        log.actor.toLowerCase().includes(query) ||
        log.hospital.toLowerCase().includes(query);

      const matchesCategory =
        categoryFilter === "All categories" || log.category === categoryFilter;

      const matchesHospital =
        hospitalFilter === "All hospitals" || log.hospital === hospitalFilter;

      const matchesStatus =
        statusFilter === "All statuses" || log.status === statusFilter;

      const matchesDate =
        !dateFilter || log.timestamp.slice(0, 10) === dateFilter;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesHospital &&
        matchesStatus &&
        matchesDate
      );
    });
  }, [logs, search, categoryFilter, hospitalFilter, statusFilter, dateFilter]);

  const successCount = logs.filter((log) => log.status === "Success").length;

  const failedCount = logs.filter((log) => log.status === "Failed").length;

  const warningCount = logs.filter((log) => log.status === "Warning").length;

  const clearFilters = () => {
    setSearch("");
    setCategoryFilter("All categories");
    setHospitalFilter("All hospitals");
    setStatusFilter("All statuses");
    setDateFilter("");
  };

  const hasFilters =
    search ||
    categoryFilter !== "All categories" ||
    hospitalFilter !== "All hospitals" ||
    statusFilter !== "All statuses" ||
    dateFilter;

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

        {/* Statistics */}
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

        {/* Activity table */}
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

            <div className="flex flex-col gap-3 lg:flex-row">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-4 ">
                <div className="relative">
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="h-11 w-full appearance-none rounded-xl border border-border bg-background px-3 pr-9 text-sm outline-none focus:border-[#176B55] dark:focus:border-[#49A887]"
                  >
                    <option>All categories</option>
                    <option>Authentication</option>
                    <option>Hospital</option>
                    <option>Administrator</option>
                    <option>Patient</option>
                    <option>Medical record</option>
                    <option>System</option>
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
                    <option>All hospitals</option>
                    {hospitals.map((hospital) => (
                      <option key={hospital}>{hospital}</option>
                    ))}
                    <option>Platform</option>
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
                    <option>Success</option>
                    <option>Warning</option>
                    <option>Failed</option>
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
                {filteredLogs.map((log) => {
                  const Icon = getCategoryIcon(log.category);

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

                      <td className="px-5 py-4">
                        <span className="text-xs font-medium text-muted">
                          {log.category}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium">{log.actor}</p>
                        <p className="mt-1 text-[11px] text-muted">
                          {log.actorRole}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium">{log.hospital}</p>
                        <p className="mt-1 text-[11px] text-muted">
                          {log.hospitalId}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-sm text-muted">
                          <Clock3 size={14} />
                          {formatDateTime(log.timestamp)}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusClasses(log.status)}`}
                        >
                          {log.status}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <button
                          onClick={() => setSelectedLog(log)}
                          aria-label={`View ${log.id}`}
                          className="rounded-lg p-2 text-muted transition hover:bg-[#E8F1EB] hover:text-[#176B55] dark:hover:bg-[#203B30] dark:hover:text-[#49A887]"
                        >
                          <Eye size={17} />
                        </button>
                      </td>
                    </tr>
                  );
                })}

                {filteredLogs.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-16 text-center">
                      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-background text-muted">
                        <Activity size={22} />
                      </div>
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
            Demonstration data only. Production audit logs should be
            server-generated, append-only, access-controlled and retained
            according to your audit and compliance requirements. Avoid recording
            passwords, tokens or unnecessary patient information.
          </p>
        </div>
      </div>

      {/* Log details modal */}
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

            <div className="p-5">
              <div className="mb-5 flex items-start gap-3">
                <div className="rounded-xl bg-[#E8F1EB] p-3 text-[#176B55] dark:bg-[#203B30] dark:text-[#49A887]">
                  {(() => {
                    const Icon = getCategoryIcon(selectedLog.category);
                    return <Icon size={21} />;
                  })()}
                </div>

                <div>
                  <h3 className="text-base font-bold">{selectedLog.action}</h3>
                  <p className="mt-1 text-xs text-muted">{selectedLog.id}</p>
                  <span
                    className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${getStatusClasses(selectedLog.status)}`}
                  >
                    {selectedLog.status}
                  </span>
                </div>
              </div>

              <div className="mb-4 rounded-xl border border-border bg-background p-4">
                <p className="text-xs font-medium text-muted">Description</p>
                <p className="mt-1.5 text-sm leading-relaxed">
                  {selectedLog.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    label: "Category",
                    value: selectedLog.category,
                  },
                  {
                    label: "Actor",
                    value: selectedLog.actor,
                  },
                  {
                    label: "Role",
                    value: selectedLog.actorRole,
                  },
                  {
                    label: "Hospital",
                    value: selectedLog.hospital,
                  },
                  {
                    label: "Hospital ID",
                    value: selectedLog.hospitalId,
                  },
                  {
                    label: "IP address",
                    value: selectedLog.ipAddress,
                  },
                  {
                    label: "Timestamp",
                    value: formatDateTime(selectedLog.timestamp),
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-border bg-background p-3.5"
                  >
                    <p className="text-xs text-muted">{item.label}</p>
                    <p className="mt-1 break-words text-sm font-semibold">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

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
