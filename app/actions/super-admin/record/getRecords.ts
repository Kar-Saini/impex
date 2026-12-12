"use server";

import prisma from "@/utils/prisma";
import { requireSuperAdmin } from "@/lib/auth-guard";

export async function getRecords() {
  await requireSuperAdmin();

  const [records, hospitals] = await Promise.all([
    prisma.record.findMany({
      where: {
        deletedAt: null,
      },
      orderBy: {
        recordDate: "desc",
      },
      select: {
        id: true,
        registrationNumber: true,
        description: true,
        recordDate: true,
        status: true,
        createdAt: true,

        patient: {
          select: {
            id: true,
            name: true,
            patientNumber: true,
          },
        },

        hospital: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },

        createdBy: {
          select: {
            name: true,
          },
        },

        documents: {
          select: {
            id: true,
            type: true,
            fileName: true,
          },
        },
      },
    }),

    prisma.hospital.findMany({
      orderBy: {
        name: "asc",
      },
      select: {
        id: true,
        name: true,
        code: true,
      },
    }),
  ]);

  return { records, hospitals };
}
