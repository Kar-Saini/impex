import Link from "next/link";
import { headers } from "next/headers";
import { Activity, ArrowUpRight } from "lucide-react";

import { auth } from "@/lib/auth";
import prisma from "@/utils/prisma";

import LogoutButton from "./logout-button";

async function getCurrentUser() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) return null;

  return prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true,
      role: true,
      status: true,
      hospital: {
        select: { name: true },
      },
    },
  });
}

function getAccountLabel(
  role: "SUPER_ADMIN" | "HOSPITAL_ADMIN",
  hospitalName?: string | null,
) {
  if (role === "SUPER_ADMIN") return "Super Admin";

  return `Hospital Admin · ${hospitalName ?? "Unassigned"}`;
}

export default async function AppBar() {
  const user = await getCurrentUser();

  const isAuthenticated = user?.status === "ACTIVE";

  return (
    <header className="relative z-50 px-5 pt-4 sm:px-8 sm:pt-5">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-xl border border-border bg-surface/90 px-4 backdrop-blur-md sm:px-6"
      >
        <Link
          href="/"
          aria-label="IMPEX home"
          className="flex items-center gap-2.5"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Activity size={18} strokeWidth={1.8} />
          </div>

          <div>
            <span className="text-[21px] font-bold leading-none tracking-[-0.06em]">
              IMPEX<span className="text-accent">.</span>
            </span>

            <p className="mt-1 text-[8px] font-medium tracking-[0.16em] text-muted">
              HEALTHCARE MANAGEMENT
            </p>
          </div>
        </Link>

        {isAuthenticated && user ? (
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-xs font-semibold text-foreground">
                {user.name}
              </p>

              <p className="text-[10px] text-muted">
                {getAccountLabel(user.role, user.hospital?.name)}
              </p>
            </div>

            <LogoutButton />
          </div>
        ) : (
          <Link
            href="/login"
            className="group inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-[13px] font-medium text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-input-focus"
          >
            Sign in
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        )}
      </nav>
    </header>
  );
}
