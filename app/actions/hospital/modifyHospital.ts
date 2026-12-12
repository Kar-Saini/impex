"use server";

import prisma from "@/utils/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { Prisma, HospitalStatus } from "@/app/generated/prisma/client";

interface ModifyHospitalData {
  id: string;
  name?: string;
  code?: string;
  address?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  phone?: string;
  email?: string;
  logoUrl?: string;
  status?: "ACTIVE" | "INACTIVE";
}

export default async function modifyHospital(data: ModifyHospitalData) {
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
        message: "You are not authorized to modify hospitals.",
      };
    }

    // 3. Validate input
    if (!data || typeof data !== "object" || typeof data.id !== "string") {
      return {
        success: false,
        message: "Invalid hospital data.",
      };
    }

    const id = data.id.trim();

    if (!id) {
      return {
        success: false,
        message: "Hospital ID is required.",
      };
    }

    const updateData: Prisma.HospitalUncheckedUpdateInput = {
      updatedById: session.user.id,
    };

    if (data.name !== undefined) {
      const value = data.name.trim();

      if (!value || value.length > 150) {
        return {
          success: false,
          message: "Invalid hospital name.",
        };
      }

      updateData.name = value;
    }

    if (data.code !== undefined) {
      const value = data.code.trim().toUpperCase();

      if (!value || value.length > 30) {
        return {
          success: false,
          message: "Invalid hospital code.",
        };
      }

      updateData.code = value;
    }

    if (data.address !== undefined) {
      const value = data.address.trim();

      if (!value || value.length > 500) {
        return {
          success: false,
          message: "Invalid hospital address.",
        };
      }

      updateData.address = value;
    }

    if (data.city !== undefined) {
      updateData.city = data.city.trim() || null;
    }

    if (data.state !== undefined) {
      updateData.state = data.state.trim() || null;
    }

    if (data.postalCode !== undefined) {
      updateData.postalCode = data.postalCode.trim() || null;
    }

    if (data.country !== undefined) {
      updateData.country = data.country.trim() || undefined;
    }

    if (data.phone !== undefined) {
      updateData.phone = data.phone.trim() || null;
    }

    if (data.email !== undefined) {
      const email = data.email.trim().toLowerCase();

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return {
          success: false,
          message: "Invalid email address.",
        };
      }

      updateData.email = email || null;
    }

    if (data.logoUrl !== undefined) {
      const logoUrl = data.logoUrl.trim();

      if (logoUrl) {
        try {
          const url = new URL(logoUrl);

          if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("Invalid protocol");
          }
        } catch {
          return {
            success: false,
            message: "Invalid logo URL.",
          };
        }
      }

      updateData.logoUrl = logoUrl || null;
    }

    if (data.status !== undefined) {
      if (!["ACTIVE", "INACTIVE"].includes(data.status)) {
        return {
          success: false,
          message: "Invalid hospital status.",
        };
      }

      updateData.status = data.status as HospitalStatus;
    }

    if (Object.keys(updateData).length === 1) {
      return {
        success: false,
        message: "No changes provided.",
      };
    }

    // 4. Update hospital
    const hospital = await prisma.hospital.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        code: true,
        name: true,
        status: true,
        updatedAt: true,
      },
    });

    // 5. Revalidate
    revalidatePath("/super-admin");
    revalidatePath("/super-admin/hospitals");
    revalidatePath(`/super-admin/hospitals/${id}`);

    return {
      success: true,
      message: "Hospital updated successfully.",
      hospital,
    };
  } catch (error) {
    console.error("modifyHospital error:", error);

    if (typeof error === "object" && error !== null && "code" in error) {
      if (error.code === "P2002") {
        return {
          success: false,
          message: "A hospital with this code already exists.",
        };
      }

      if (error.code === "P2025") {
        return {
          success: false,
          message: "Hospital not found.",
        };
      }
    }

    return {
      success: false,
      message: "Unable to update hospital. Please try again.",
    };
  }
}
