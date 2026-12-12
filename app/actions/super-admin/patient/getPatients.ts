"use server";

import prisma from "@/utils/prisma";
import { requireSuperAdmin } from "@/lib/auth-guard";

export async function getAllPatients() {
  await requireSuperAdmin();

  const patients = await prisma.patient.findMany({
    orderBy: {
      createdAt: "desc",
    },
    include: {
      hospital: {
        select: {
          id: true,
          name: true,
          code: true,
        },
      },
    },
  });

  return patients;
}
