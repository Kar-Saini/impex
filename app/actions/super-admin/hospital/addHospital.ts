"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import prisma from "@/utils/prisma";
import { requireSuperAdmin } from "@/lib/auth-guard";

type CreateHospitalInput = {
  name: string;
  address: string;
  city: string;
  state: string;
  postalCode?: string;
};

export async function createHospital(input: CreateHospitalInput) {
  await requireSuperAdmin();

  const name = input.name?.trim();
  const address = input.address?.trim();
  const city = input.city?.trim();
  const state = input.state?.trim();
  const postalCode = input.postalCode?.trim() || null;

  if (!name || !address || !city || !state) {
    return {
      success: false,
      error: "Please provide the hospital name, address, city and state.",
    };
  }

  if (name.length > 150 || address.length > 300) {
    return {
      success: false,
      error: "Hospital name or address is too long.",
    };
  }

  const existingHospital = await prisma.hospital.findFirst({
    where: {
      name: {
        equals: name,
        mode: "insensitive",
      },
    },
    select: { id: true },
  });

  if (existingHospital) {
    return {
      success: false,
      error: "A hospital with this name already exists.",
    };
  }

  try {
    const hospital = await prisma.hospital.create({
      data: {
        code: `HSP-${randomUUID().slice(0, 8).toUpperCase()}`,
        name,
        address,
        city,
        state,
        postalCode,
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
      },
    });

    revalidatePath("/superadmin/hospitals");
    revalidatePath("/superadmin");

    return {
      success: true,
      hospital,
    };
  } catch (error) {
    console.error("Create hospital failed:", error);

    return {
      success: false,
      error: "Unable to create hospital. Please try again.",
    };
  }
}
