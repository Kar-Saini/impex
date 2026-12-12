"use server";

import prisma from "@/utils/prisma";
import { requireSuperAdmin } from "@/lib/auth-guard";

export async function getAuditLogs() {
  await requireSuperAdmin();

  const [logs, hospitals] = await Promise.all([
    prisma.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        category: true,
        status: true,
        action: true,
        description: true,
        actorId: true,
        actorName: true,
        actorRole: true,
        hospitalId: true,
        entityType: true,
        entityId: true,
        ipAddress: true,
        userAgent: true,
        createdAt: true,
        actor: {
          select: {
            name: true,
            email: true,
            role: true,
          },
        },
        hospital: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
      },
    }),

    prisma.hospital.findMany({
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        code: true,
      },
    }),
  ]);

  return { logs, hospitals };
}
