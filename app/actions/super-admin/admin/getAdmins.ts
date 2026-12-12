"use server";

import prisma from "@/utils/prisma";
import { requireSuperAdmin } from "@/lib/auth-guard";

export async function getAdmins() {
  await requireSuperAdmin();

  const admins = await prisma.user.findMany({
    where: {
      role: "HOSPITAL_ADMIN",
    },
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      name: true,
      email: true,
      status: true,
      createdAt: true,
      hospitalId: true,
      hospital: {
        select: {
          id: true,
          name: true,
          code: true,
        },
      },
    },
  });

  return admins;
}
