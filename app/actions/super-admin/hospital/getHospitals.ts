"use server";

import prisma from "@/utils/prisma";
import { requireSuperAdmin } from "@/lib/auth-guard";

export async function getHospitals() {
  await requireSuperAdmin();

  const hospitals = await prisma.hospital.findMany({
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      code: true,
      name: true,
      address: true,
      city: true,
      state: true,
      postalCode: true,
      status: true,
      createdAt: true,

      _count: {
        select: {
          admins: true,
          patients: true,
          records: {
            where: {
              deletedAt: null,
            },
          },
        },
      },
    },
  });

  return hospitals.map((hospital) => ({
    ...hospital,
    admins: hospital._count.admins,
    patients: hospital._count.patients,
    records: hospital._count.records,
    location: [hospital.city, hospital.state].filter(Boolean).join(", "),
  }));
}
