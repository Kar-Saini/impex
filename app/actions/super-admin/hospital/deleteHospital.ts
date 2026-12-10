"use server";

import prisma from "@/utils/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

export default async function deleteHospital(id: string) {
  try {
    // 1. Authenticate
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user || session.user.status !== "ACTIVE") {
      return {
        success: false,
        message: "Unauthorized. Please log in.",
      };
    }

    // 2. Authorize
    if (session.user.role !== "SUPER_ADMIN") {
      return {
        success: false,
        message: "You are not authorized to deactivate hospitals.",
      };
    }

    // 3. Validate ID
    if (typeof id !== "string" || !id.trim()) {
      return {
        success: false,
        message: "Invalid hospital ID.",
      };
    }

    // 4. Check hospital existence and current status
    const existingHospital = await prisma.hospital.findUnique({
      where: { id: id.trim() },
      select: {
        id: true,
        name: true,
        status: true,
      },
    });

    if (!existingHospital) {
      return {
        success: false,
        message: "Hospital not found.",
      };
    }

    if (existingHospital.status === "INACTIVE") {
      return {
        success: false,
        message: "Hospital is already inactive.",
      };
    }

    // 5. Deactivate hospital
    const hospital = await prisma.hospital.update({
      where: { id: existingHospital.id },
      data: {
        status: "INACTIVE",
        updatedById: session.user.id,
      },
      select: {
        id: true,
        name: true,
        code: true,
        status: true,
        updatedAt: true,
      },
    });

    // 6. Revalidate
    revalidatePath("/super-admin");
    revalidatePath("/super-admin/hospitals");
    revalidatePath(`/super-admin/hospitals/${id}`);

    return {
      success: true,
      message: "Hospital deactivated successfully.",
      hospital,
    };
  } catch (error) {
    console.error("deleteHospital error:", error);

    return {
      success: false,
      message: "Unable to deactivate hospital. Please try again.",
    };
  }
}
