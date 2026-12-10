import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { hashPassword } from "better-auth/crypto";
import { PrismaClient } from "../app/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is missing");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const SUPER_ADMIN_PASSWORD = "SuperAdmin@123";
const HOSPITAL_ADMIN_PASSWORD = "Hospital@123";

const hospitals = [
  {
    code: "HSP-001",
    name: "Hospital 1",
    address: "123 Baner Road, Pune",
    city: "Pune",
    state: "Maharashtra",
  },
  {
    code: "HSP-002",
    name: "Hospital 2",
    address: "45 Andheri West, Mumbai",
    city: "Mumbai",
    state: "Maharashtra",
  },
  {
    code: "HSP-003",
    name: "Hospital 3",
    address: "78 Whitefield Road, Bangalore",
    city: "Bangalore",
    state: "Karnataka",
  },
  {
    code: "HSP-004",
    name: "Hospital 4",
    address: "22 Hitech City Road, Hyderabad",
    city: "Hyderabad",
    state: "Telangana",
  },
  {
    code: "HSP-005",
    name: "Hospital 5",
    address: "15 Connaught Place, New Delhi",
    city: "Delhi",
    state: "Delhi",
  },
];

const firstNames = [
  "Aarav",
  "Vivaan",
  "Aditya",
  "Ishaan",
  "Arjun",
  "Rohan",
  "Ananya",
  "Diya",
  "Meera",
  "Ira",
  "Saanvi",
  "Kavya",
  "Rahul",
  "Neha",
  "Priya",
  "Karan",
  "Aditi",
  "Kabir",
];

const lastNames = [
  "Sharma",
  "Patel",
  "Mehta",
  "Verma",
  "Kapoor",
  "Reddy",
  "Nair",
  "Iyer",
  "Malhotra",
  "Deshmukh",
];

const recordTypes = [
  "General consultation",
  "Blood test",
  "Radiology report",
  "Cardiology consultation",
  "Dental examination",
  "Orthopaedic consultation",
  "Annual health checkup",
  "Pathology report",
  "Follow-up consultation",
  "MRI scan",
  "Discharge summary",
];

function pick<T>(items: T[], index: number): T {
  return items[index % items.length];
}

async function upsertUser({
  name,
  email,
  passwordHash,
  role,
  hospitalId,
}: {
  name: string;
  email: string;
  passwordHash: string;
  role: "SUPER_ADMIN" | "HOSPITAL_ADMIN";
  hospitalId: string | null;
}) {
  const user = await prisma.user.upsert({
    where: { email },
    update: {
      name,
      role,
      status: "ACTIVE",
      hospitalId,
      emailVerified: true,
      deactivatedAt: null,
    },
    create: {
      name,
      email,
      role,
      status: "ACTIVE",
      hospitalId,
      emailVerified: true,
    },
  });

  await prisma.account.upsert({
    where: {
      providerId_accountId: {
        providerId: "credential",
        accountId: user.id,
      },
    },
    update: {
      password: passwordHash,
    },
    create: {
      accountId: user.id,
      providerId: "credential",
      userId: user.id,
      password: passwordHash,
    },
  });

  return user;
}

async function main() {
  console.log("Starting IMPEX database seed...");

  // Hash passwords once.
  const superAdminHash = await hashPassword(SUPER_ADMIN_PASSWORD);
  const hospitalAdminHash = await hashPassword(HOSPITAL_ADMIN_PASSWORD);

  // 1. Super Admin
  await upsertUser({
    name: "IMPEX Super Admin",
    email: "superadmin@impex.dev",
    passwordHash: superAdminHash,
    role: "SUPER_ADMIN",
    hospitalId: null,
  });

  console.log("Super Admin created.");

  // 2. Hospitals
  // Always use the IDs returned by Prisma.
  const seededHospitals: {
    id: string;
    code: string;
    name: string;
    city: string;
    state: string;
  }[] = [];

  for (const hospital of hospitals) {
    const savedHospital = await prisma.hospital.upsert({
      where: { code: hospital.code },
      update: {
        name: hospital.name,
        address: hospital.address,
        city: hospital.city,
        state: hospital.state,
        country: "India",
        status: "ACTIVE",
      },
      create: {
        ...hospital,
        country: "India",
        status: "ACTIVE",
      },
      select: {
        id: true,
        code: true,
        name: true,
        city: true,
        state: true,
      },
    });

    seededHospitals.push(savedHospital);
  }

  console.log("5 hospitals created.");

  // 3. Hospital Admins
  const adminsByHospital = new Map<string, string[]>();

  for (
    let hospitalIndex = 0;
    hospitalIndex < seededHospitals.length;
    hospitalIndex++
  ) {
    const hospital = seededHospitals[hospitalIndex];
    const adminIds: string[] = [];

    for (let adminIndex = 1; adminIndex <= 3; adminIndex++) {
      const admin = await upsertUser({
        name: `Hospital ${hospitalIndex + 1} Admin ${adminIndex}`,
        email: `hosp${hospitalIndex + 1}admin${adminIndex}@impex.dev`,
        passwordHash: hospitalAdminHash,
        role: "HOSPITAL_ADMIN",
        hospitalId: hospital.id,
      });

      adminIds.push(admin.id);
    }

    adminsByHospital.set(hospital.id, adminIds);
  }

  console.log("15 Hospital Admins created.");

  // 4. Patients and Medical Records
  for (
    let hospitalIndex = 0;
    hospitalIndex < seededHospitals.length;
    hospitalIndex++
  ) {
    const hospital = seededHospitals[hospitalIndex];
    const adminIds = adminsByHospital.get(hospital.id)!;
    const patientIds: string[] = [];

    // 6 patients per hospital.
    for (let patientIndex = 1; patientIndex <= 6; patientIndex++) {
      const firstName = pick(firstNames, hospitalIndex * 6 + patientIndex - 1);

      const lastName = pick(lastNames, hospitalIndex * 3 + patientIndex - 1);

      const patientNumber = `${hospital.code}-P${String(patientIndex).padStart(3, "0")}`;

      const dateOfBirth = new Date(
        1978 + ((hospitalIndex * 7 + patientIndex * 3) % 28),
        (patientIndex * 2) % 12,
        1 + ((patientIndex * 3) % 27),
      );

      const patient = await prisma.patient.upsert({
        where: {
          hospitalId_patientNumber: {
            hospitalId: hospital.id,
            patientNumber,
          },
        },
        update: {
          name: `${firstName} ${lastName}`,
          dateOfBirth,
          gender: patientIndex % 2 === 0 ? "FEMALE" : "MALE",
          nationality: "Indian",
          email: `patient.${hospitalIndex + 1}.${patientIndex}@example.com`,
          phone: `900000${hospitalIndex + 1}${String(patientIndex).padStart(3, "0")}`,
          status: "ACTIVE",
        },
        create: {
          hospitalId: hospital.id,
          patientNumber,
          name: `${firstName} ${lastName}`,
          dateOfBirth,
          gender: patientIndex % 2 === 0 ? "FEMALE" : "MALE",
          nationality: "Indian",
          email: `patient.${hospitalIndex + 1}.${patientIndex}@example.com`,
          phone: `900000${hospitalIndex + 1}${String(patientIndex).padStart(3, "0")}`,
          status: "ACTIVE",
        },
        select: {
          id: true,
        },
      });

      patientIds.push(patient.id);
    }

    // Exactly 11 records per hospital.
    for (let recordIndex = 1; recordIndex <= 11; recordIndex++) {
      const patientId = patientIds[(recordIndex - 1) % patientIds.length];

      const registrationNumber = `${hospital.code}-R${String(recordIndex).padStart(3, "0")}`;

      const recordDate = new Date(
        2026,
        10 - ((recordIndex - 1) % 6),
        1 + ((recordIndex * 2) % 27),
        10,
        30,
      );

      await prisma.record.upsert({
        where: {
          hospitalId_registrationNumber: {
            hospitalId: hospital.id,
            registrationNumber,
          },
        },
        update: {
          patientId,
          description: pick(recordTypes, recordIndex - 1),
          recordDate,
          status: recordIndex % 5 === 0 ? "PENDING" : "COMPLETED",
          createdById: adminIds[(recordIndex - 1) % adminIds.length],
        },
        create: {
          hospitalId: hospital.id,
          patientId,
          registrationNumber,
          description: pick(recordTypes, recordIndex - 1),
          recordDate,
          status: recordIndex % 5 === 0 ? "PENDING" : "COMPLETED",
          createdById: adminIds[(recordIndex - 1) % adminIds.length],
        },
      });
    }

    console.log(`${hospital.name}: 6 patients and 11 records seeded.`);
  }

  console.log("\nIMPEX seed completed successfully.");
  console.log("Hospitals: 5");
  console.log("Super Admins: 1");
  console.log("Hospital Admins: 15");
  console.log("Patients: 30");
  console.log("Medical Records: 55");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
