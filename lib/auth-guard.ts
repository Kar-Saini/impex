import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import prisma from "@/utils/prisma";
import { UserRole } from "@/app/generated/prisma/client";

export async function getSession() {
  const requestHeaders = await headers();

  try {
    const session = await auth.api.getSession({
      headers: requestHeaders,
    });

    console.log("SESSION RESULT:", session ? "Found" : "Not found");

    return session;
  } catch (error) {
    console.error("GET SESSION ERROR:", error);
    throw error;
  }
}

export async function requireAuth() {
  const session = await getSession();

  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      role: true,
      status: true,
      hospitalId: true,
    },
  });

  if (!user || user.status !== "ACTIVE") {
    throw new Error("Account is inactive or unavailable");
  }

  return { session, user };
}

export async function requireRole(role: UserRole) {
  const authContext = await requireAuth();

  if (authContext.user.role !== role) {
    throw new Error("Forbidden");
  }

  return authContext;
}

export async function requireHospitalAdmin() {
  const authContext = await requireRole("HOSPITAL_ADMIN");

  const hospitalId = authContext.user.hospitalId;

  if (!hospitalId) {
    throw new Error("Hospital assignment missing");
  }

  const hospital = await prisma.hospital.findUnique({
    where: { id: hospitalId },
    select: { status: true },
  });

  if (!hospital || hospital.status !== "ACTIVE") {
    throw new Error("Hospital is inactive or unavailable");
  }

  return {
    ...authContext,
    hospitalId,
  };
}

export async function requireSuperAdmin() {
  return requireRole("SUPER_ADMIN");
}
