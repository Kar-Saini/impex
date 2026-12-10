"use server";

import prisma from "@/utils/prisma";
import { requireSuperAdmin } from "@/lib/auth-guard";

export async function getSuperAdminDashboardData() {
  await requireSuperAdmin();

  const [
    totalHospitals,
    totalPatients,
    totalAdmins,
    totalRecords,
    recentRecords,
    hospitals,
  ] = await Promise.all([
    prisma.hospital.count(),

    prisma.patient.count(),

    prisma.user.count({
      where: {
        role: "HOSPITAL_ADMIN",
      },
    }),

    prisma.record.count(),

    prisma.record.findMany({
      take: 4,
      orderBy: {
        recordDate: "desc",
      },
      select: {
        id: true,
        registrationNumber: true,
        description: true,
        recordDate: true,
        status: true,
        patient: {
          select: {
            name: true,
          },
        },
        hospital: {
          select: {
            name: true,
          },
        },
      },
    }),

    prisma.hospital.findMany({
      take: 4,
      orderBy: {
        name: "asc",
      },
      select: {
        id: true,
        name: true,
        city: true,
        state: true,
        status: true,
        _count: {
          select: {
            admins: true,
            patients: true,
          },
        },
      },
    }),
  ]);

  return {
    stats: {
      totalHospitals,
      totalPatients,
      totalAdmins,
      totalRecords,
    },
    recentRecords,
    hospitals,
  };
}
