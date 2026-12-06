"use client";

import { Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Receipt,
  UserRound,
  MapPin,
  Percent,
  Wallet,
  XCircle,
} from "lucide-react";

type PatientRecord = {
  id: number;
  registrationNumber: string;
  patientNumber: string;
  gender: string;
  nationality: string;
  passportNumber: string;
  description: string;
  invoiceNumber: string;
  invoiceUploaded: boolean;
  invoiceAmount: number;
  referralPercentage: number;
  date: string;
  paymentSettled: boolean;
  paymentDate: string | null;
  createdBy: string;
};

const hospitalData: Record<string, { name: string; location: string }> = {
  "1": {
    name: "Apollo Hospital",
    location: "Pune, Maharashtra",
  },
  "2": {
    name: "City Care Medical",
    location: "Mumbai, Maharashtra",
  },
  "3": {
    name: "Sunrise Multispeciality",
    location: "Bangalore, Karnataka",
  },
  "4": {
    name: "Green Valley Hospital",
    location: "Hyderabad, Telangana",
  },
  "5": {
    name: "Lifeline Healthcare",
    location: "Delhi, India",
  },
};

const mockRecords: PatientRecord[] = [
  {
    id: 1,
    registrationNumber: "REG-2026-001",
    patientNumber: "PAT-001",
    gender: "Male",
    nationality: "Indian",
    passportNumber: "P1234567",
    description: "Cardiology consultation and diagnostic procedures.",
    invoiceNumber: "INV-2026-001",
    invoiceUploaded: true,
    invoiceAmount: 25000,
    referralPercentage: 10,
    date: "2026-12-06",
    paymentSettled: true,
    paymentDate: "2026-12-06",
    createdBy: "Rahul Sharma",
  },
  {
    id: 2,
    registrationNumber: "REG-2026-002",
    patientNumber: "PAT-002",
    gender: "Female",
    nationality: "Indian",
    passportNumber: "P7654321",
    description: "Orthopaedic consultation and MRI scan.",
    invoiceNumber: "INV-2026-002",
    invoiceUploaded: false,
    invoiceAmount: 18500,
    referralPercentage: 8,
    date: "2026-12-05",
    paymentSettled: false,
    paymentDate: null,
    createdBy: "Priya Mehta",
  },
  {
    id: 3,
    registrationNumber: "REG-2026-003",
    patientNumber: "PAT-003",
    gender: "Male",
    nationality: "British",
    passportNumber: "GB123456",
    description: "General surgery and post-operative care.",
    invoiceNumber: "INV-2026-003",
    invoiceUploaded: true,
    invoiceAmount: 32000,
    referralPercentage: 12,
    date: "2026-11-28",
    paymentSettled: false,
    paymentDate: null,
    createdBy: "Amit Verma",
  },
  {
    id: 4,
    registrationNumber: "REG-2026-004",
    patientNumber: "PAT-004",
    gender: "Female",
    nationality: "Indian",
    passportNumber: "P9988776",
    description: "Dermatology consultation.",
    invoiceNumber: "INV-2026-004",
    invoiceUploaded: true,
    invoiceAmount: 12000,
    referralPercentage: 5,
    date: "2026-11-20",
    paymentSettled: true,
    paymentDate: "2026-11-22",
    createdBy: "Rahul Sharma",
  },
  {
    id: 5,
    registrationNumber: "REG-2026-005",
    patientNumber: "PAT-005",
    gender: "Male",
    nationality: "American",
    passportNumber: "US123456",
    description: "Neurology consultation and follow-up.",
    invoiceNumber: "INV-2026-005",
    invoiceUploaded: false,
    invoiceAmount: 28000,
    referralPercentage: 10,
    date: "2026-10-15",
    paymentSettled: true,
    paymentDate: "2026-10-18",
    createdBy: "Priya Mehta",
  },
];

const formatDate = (date: string | null) => {
  if (!date) return "Not available";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const formatCurrency = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export default function PatientRecordDetailPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-background p-8 text-foreground">
          Loading patient record...
        </main>
      }
    >
      <PatientRecordDetailContent />
    </Suspense>
  );
}

function PatientRecordDetailContent() {
  const params = useParams<{
    id: string;
    recordId: string;
  }>();

  const router = useRouter();

  const hospital = hospitalData[params.id];

  const record = mockRecords.find(
    (item) => item.id === Number(params.recordId),
  );

  if (!hospital) {
    return (
      <main className="min-h-screen bg-background p-6 text-foreground">
        <button
          onClick={() => router.push("/dashboard")}
          className="flex items-center gap-2 text-sm text-muted hover:text-foreground"
        >
          <ArrowLeft size={16} />
          All hospitals
        </button>

        <p className="mt-10 font-semibold">Hospital not found.</p>
      </main>
    );
  }

  if (!record) {
    return (
      <main className="min-h-screen bg-background p-6 text-foreground">
        <button
          onClick={() => router.push(`/hospital/${params.id}/records`)}
          className="flex items-center gap-2 text-sm text-muted hover:text-foreground"
        >
          <ArrowLeft size={16} />
          Back to records
        </button>

        <div className="mt-16 text-center">
          <FileText className="mx-auto text-muted" size={40} />
          <h2 className="mt-4 text-xl font-semibold">Record not found</h2>
          <p className="mt-2 text-sm text-muted">
            The requested patient record does not exist.
          </p>
        </div>
      </main>
    );
  }

  const referralAmount =
    (record.invoiceAmount * record.referralPercentage) / 100;

  return (
    <main className="min-h-screen bg-background px-4 py-6 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Navigation */}
        <button
          onClick={() => router.push(`/hospital/${params.id}/records`)}
          className="mb-6 flex items-center gap-2 text-sm text-muted transition hover:text-foreground"
        >
          <ArrowLeft size={17} />
          Back to records
        </button>

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm text-muted">
              <span>{hospital.name}</span>
              <span>/</span>
              <span>Patient records</span>
              <span>/</span>
              <span className="text-foreground">Record details</span>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Patient record
            </h1>

            <p className="mt-2 text-sm text-muted">
              Complete information for {record.registrationNumber}
            </p>
          </div>

          <div
            className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-2 text-sm font-medium ${
              record.paymentSettled
                ? "bg-green-500/10 text-green-700 dark:text-green-400"
                : "bg-amber-500/10 text-amber-700 dark:text-amber-400"
            }`}
          >
            {record.paymentSettled ? (
              <CheckCircle2 size={16} />
            ) : (
              <Clock3 size={16} />
            )}

            {record.paymentSettled ? "Payment settled" : "Payment pending"}
          </div>
        </div>

        {/* Summary cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SummaryCard
            icon={<Receipt size={19} />}
            label="Invoice amount"
            value={formatCurrency(record.invoiceAmount)}
          />

          <SummaryCard
            icon={<Percent size={19} />}
            label="Referral percentage"
            value={`${record.referralPercentage}%`}
          />

          <SummaryCard
            icon={<Wallet size={19} />}
            label="Referral amount"
            value={formatCurrency(referralAmount)}
          />

          <SummaryCard
            icon={<CalendarDays size={19} />}
            label="Registration date"
            value={formatDate(record.date)}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main details */}
          <div className="space-y-6 lg:col-span-2">
            {/* Patient information */}
            <SectionCard
              icon={<UserRound size={19} />}
              title="Patient information"
              description="Personal and identification details"
            >
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                <DetailField
                  label="Registration number"
                  value={record.registrationNumber}
                />

                <DetailField
                  label="Patient number"
                  value={record.patientNumber}
                />

                <DetailField label="Gender" value={record.gender} />

                <DetailField label="Nationality" value={record.nationality} />

                <DetailField
                  label="Passport number"
                  value={record.passportNumber}
                />
              </div>
            </SectionCard>

            {/* Record information */}
            <SectionCard
              icon={<FileText size={19} />}
              title="Record information"
              description="Details about the patient's visit"
            >
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                <DetailField
                  label="Registration date"
                  value={formatDate(record.date)}
                />

                <DetailField label="Created by" value={record.createdBy} />

                <div className="sm:col-span-2">
                  <DetailField label="Description" value={record.description} />
                </div>
              </div>
            </SectionCard>

            {/* Invoice information */}
            <SectionCard
              icon={<Receipt size={19} />}
              title="Invoice information"
              description="Invoice and billing details"
            >
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                <DetailField
                  label="Invoice number"
                  value={record.invoiceNumber}
                />

                <DetailField
                  label="Invoice amount"
                  value={formatCurrency(record.invoiceAmount)}
                />

                <div>
                  <p className="mb-2 text-xs font-medium text-muted">
                    Invoice document
                  </p>

                  <div
                    className={`flex w-fit items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${
                      record.invoiceUploaded
                        ? "bg-green-500/10 text-green-700 dark:text-green-400"
                        : "bg-amber-500/10 text-amber-700 dark:text-amber-400"
                    }`}
                  >
                    {record.invoiceUploaded ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <XCircle size={16} />
                    )}

                    {record.invoiceUploaded ? "Uploaded" : "Not uploaded"}
                  </div>
                </div>
              </div>
            </SectionCard>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Referral details */}
            <SectionCard
              icon={<Percent size={19} />}
              title="Referral details"
              description="Referral commission breakdown"
            >
              <div className="space-y-5">
                <DetailField
                  label="Invoice amount"
                  value={formatCurrency(record.invoiceAmount)}
                />

                <DetailField
                  label="Referral percentage"
                  value={`${record.referralPercentage}%`}
                />

                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                  <p className="text-xs font-medium text-muted">
                    Calculated referral amount
                  </p>

                  <p className="mt-2 text-2xl font-semibold text-[#39875C]">
                    {formatCurrency(referralAmount)}
                  </p>

                  <p className="mt-2 text-xs text-muted">
                    {formatCurrency(record.invoiceAmount)} ×{" "}
                    {record.referralPercentage}%
                  </p>
                </div>
              </div>
            </SectionCard>

            {/* Payment details */}
            <SectionCard
              icon={<Wallet size={19} />}
              title="Payment details"
              description="Settlement information"
            >
              <div className="space-y-5">
                <div>
                  <p className="mb-2 text-xs font-medium text-muted">
                    Payment status
                  </p>

                  <div
                    className={`flex w-fit items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${
                      record.paymentSettled
                        ? "bg-green-500/10 text-green-700 dark:text-green-400"
                        : "bg-amber-500/10 text-amber-700 dark:text-amber-400"
                    }`}
                  >
                    {record.paymentSettled ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <Clock3 size={16} />
                    )}

                    {record.paymentSettled ? "Settled" : "Pending"}
                  </div>
                </div>

                <DetailField
                  label="Payment date"
                  value={
                    record.paymentDate
                      ? formatDate(record.paymentDate)
                      : "Not settled yet"
                  }
                />
              </div>
            </SectionCard>

            {/* Hospital information */}
            <SectionCard
              icon={<MapPin size={19} />}
              title="Hospital"
              description="Record ownership"
            >
              <div>
                <p className="font-medium">{hospital.name}</p>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                  <MapPin size={14} />
                  {hospital.location}
                </p>
              </div>
            </SectionCard>
          </div>
        </div>
      </div>
    </main>
  );
}

function SummaryCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-[#39875C]/10 text-[#39875C]">
        {icon}
      </div>

      <p className="text-xs font-medium text-muted">{label}</p>

      <p className="mt-2 text-xl font-semibold tracking-tight">{value}</p>
    </div>
  );
}

function SectionCard({
  icon,
  title,
  description,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex items-start gap-3 border-b border-[var(--border)] px-5 py-4">
        <div className="mt-0.5 text-[#39875C]">{icon}</div>

        <div>
          <h2 className="font-semibold">{title}</h2>
          <p className="mt-1 text-xs text-muted">{description}</p>
        </div>
      </div>

      <div className="p-5">{children}</div>
    </section>
  );
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="mb-2 text-xs font-medium text-muted">{label}</p>
      <p className="break-words text-sm font-medium">{value}</p>
    </div>
  );
}
