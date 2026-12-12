"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Mail,
  Search,
  ShieldCheck,
  Users,
  UserRound,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

import { getAdmins } from "@/app/actions/super-admin/admin/getAdmins";
import { useRouter } from "next/navigation";

type Admin = {
  id: string;
  name: string;
  email: string;
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED";
  createdAt: Date | string;
  hospitalId: string | null;
  hospital: {
    id: string;
    name: string;
    code: string;
  } | null;
};

type FilterType = "all" | "active" | "inactive";

const formatDate = (date: Date | string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const formatStatus = (status: Admin["status"]) => {
  if (status === "ACTIVE") return "Active";
  if (status === "INACTIVE") return "Inactive";
  return "Suspended";
};

export default function AdminsPage() {
  const router = useRouter();

  const [admins, setAdmins] = useState<Admin[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadAdmins() {
      try {
        setLoading(true);
        setError("");

        const data = await getAdmins();
        setAdmins(data as Admin[]);
      } catch (err) {
        console.error("Failed to load administrators:", err);
        setError("Unable to load administrators. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadAdmins();
  }, []);

  const activeCount = admins.filter(
    (admin) => admin.status === "ACTIVE",
  ).length;

  const inactiveCount = admins.filter(
    (admin) => admin.status !== "ACTIVE",
  ).length;

  const filteredAdmins = useMemo(() => {
    const query = search.trim().toLowerCase();

    return admins.filter((admin) => {
      const matchesSearch =
        admin.name.toLowerCase().includes(query) ||
        admin.email.toLowerCase().includes(query) ||
        (admin.hospital?.name ?? "").toLowerCase().includes(query);

      const matchesFilter =
        filter === "all" ||
        (filter === "active" && admin.status === "ACTIVE") ||
        (filter === "inactive" && admin.status !== "ACTIVE");

      return matchesSearch && matchesFilter;
    });
  }, [admins, search, filter]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-7 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.push("/super-admin")}
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-primary"
          >
            <ArrowLeft size={16} />
            Back to dashboard
          </button>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-muted">
            <Link href="/super-admin" className="hover:text-foreground">
              Platform
            </Link>
            <span>/</span>
            <span>Administrators</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Administrators
          </h1>

          <p className="mt-2 text-sm text-muted">
            Manage and monitor administrator accounts across your network.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
            {error}
          </div>
        )}

        {/* Classification cards */}
        <section className="mb-7 grid gap-4 sm:grid-cols-3">
          <button
            onClick={() => setFilter("all")}
            className={`rounded-xl border p-5 text-left transition ${
              filter === "all"
                ? "border-[#176B55] bg-[#E8F1EB]/70 dark:border-[#49A887] dark:bg-[#1C382D]/50"
                : "border-border bg-surface hover:border-[#176B55]/40"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-background text-muted">
                <Users size={19} />
              </div>
              {filter === "all" && (
                <span className="h-2 w-2 rounded-full bg-[#176B55] dark:bg-[#49A887]" />
              )}
            </div>

            <p className="mt-5 text-2xl font-semibold tabular-nums">
              {loading ? "—" : admins.length}
            </p>
            <p className="mt-1 text-xs font-medium text-muted">
              All administrators
            </p>
          </button>

          <button
            onClick={() => setFilter("active")}
            className={`rounded-xl border p-5 text-left transition ${
              filter === "active"
                ? "border-[#176B55] bg-[#E8F1EB]/70 dark:border-[#49A887] dark:bg-[#1C382D]/50"
                : "border-border bg-surface hover:border-[#176B55]/40"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F1EB] text-[#176B55] dark:bg-[#1C382D] dark:text-[#49A887]">
                <ShieldCheck size={19} />
              </div>
              {filter === "active" && (
                <span className="h-2 w-2 rounded-full bg-[#176B55] dark:bg-[#49A887]" />
              )}
            </div>

            <p className="mt-5 text-2xl font-semibold tabular-nums">
              {loading ? "—" : activeCount}
            </p>
            <p className="mt-1 text-xs font-medium text-muted">
              Active administrators
            </p>
          </button>

          <button
            onClick={() => setFilter("inactive")}
            className={`rounded-xl border p-5 text-left transition ${
              filter === "inactive"
                ? "border-[#176B55] bg-[#E8F1EB]/70 dark:border-[#49A887] dark:bg-[#1C382D]/50"
                : "border-border bg-surface hover:border-[#176B55]/40"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-background text-muted">
                <Activity size={19} />
              </div>
              {filter === "inactive" && (
                <span className="h-2 w-2 rounded-full bg-[#176B55] dark:bg-[#49A887]" />
              )}
            </div>

            <p className="mt-5 text-2xl font-semibold tabular-nums">
              {loading ? "—" : inactiveCount}
            </p>
            <p className="mt-1 text-xs font-medium text-muted">
              Inactive / Suspended
            </p>
          </button>
        </section>

        {/* Administrator directory */}
        <section className="overflow-hidden rounded-xl border border-border bg-surface">
          <div className="border-b border-border p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-base font-semibold">
                  {filter === "all"
                    ? "All administrators"
                    : filter === "active"
                      ? "Active administrators"
                      : "Inactive and suspended administrators"}
                </h2>
                <p className="mt-1 text-xs text-muted">
                  {loading
                    ? "Loading accounts..."
                    : `${filteredAdmins.length} accounts`}
                </p>
              </div>

              <div className="relative w-full sm:max-w-xs">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search administrators..."
                  className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none placeholder:text-muted/60 focus:border-[#176B55] focus:ring-2 focus:ring-[#176B55]/10"
                />
              </div>
            </div>
          </div>

          {loading ? (
            <div className="px-5 py-16 text-center text-sm text-muted">
              Loading administrators...
            </div>
          ) : filteredAdmins.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <UserRound size={28} className="mx-auto text-muted" />
              <p className="mt-3 text-sm font-medium">
                No administrators found
              </p>
              <p className="mt-1 text-xs text-muted">
                Try changing your search or classification.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filteredAdmins.map((admin) => (
                <div
                  key={admin.id}
                  className="flex flex-col justify-between gap-4 px-5 py-4 transition hover:bg-background/50 sm:flex-row sm:items-center"
                >
                  {/* Identity */}
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E8F1EB] text-xs font-semibold text-[#176B55] dark:bg-[#1C382D] dark:text-[#49A887]">
                      {admin.name
                        .split(" ")
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join("")
                        .toUpperCase()}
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

                  {/* Assignment and date */}
                  <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pl-14 sm:pl-0">
                    <div className="min-w-[150px]">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                        Assigned hospital
                      </p>
                      <p className="mt-1 text-xs font-medium">
                        {admin.hospital?.name ?? "Unassigned"}
                      </p>
                    </div>

                    <div className="min-w-[100px]">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                        Joined
                      </p>
                      <p className="mt-1 text-xs">
                        {formatDate(admin.createdAt)}
                      </p>
                    </div>

                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-[10px] font-medium ${
                        admin.status === "ACTIVE"
                          ? "bg-[#E8F1EB] text-[#176B55] dark:bg-[#1C382D] dark:text-[#75CBA7]"
                          : admin.status === "SUSPENDED"
                            ? "bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400"
                            : "bg-background text-muted"
                      }`}
                    >
                      {formatStatus(admin.status)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <footer className="mt-9 flex justify-between gap-2 border-t border-border py-5 text-[11px] text-muted">
          <span>IMPEX Platform Administration</span>
          <span>Administrator management</span>
        </footer>
      </div>
    </main>
  );
}
