"use client";

import { useParams, useRouter } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  MapPin,
  Plus,
  Receipt,
  Upload,
  UserRound,
  X,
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

const initialRecords: PatientRecord[] = [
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

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const formatCurrency = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

const getMonthKey = (date: string) => date.slice(0, 7);

const getMonthLabel = (month: string) =>
  new Date(`${month}-01T00:00:00`).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

export default function HospitalRecordsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-background p-8 text-foreground">
          Loading patient records...
        </main>
      }
    >
      <HospitalRecordsContent />
    </Suspense>
  );
}

function HospitalRecordsContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const hospital = hospitalData[params.id];

  const [records, setRecords] = useState(initialRecords);
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [expandedRecord, setExpandedRecord] = useState<number | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [form, setForm] = useState({
    registrationNumber: "",
    patientNumber: "",
    gender: "",
    nationality: "",
    passportNumber: "",
    description: "",
    invoiceNumber: "",
    invoiceUploaded: false,
    invoiceAmount: "",
    referralPercentage: "",
    date: new Date().toISOString().split("T")[0],
  });

  const months = useMemo(() => {
    return [...new Set(records.map((record) => getMonthKey(record.date)))].sort(
      (a, b) => b.localeCompare(a),
    );
  }, [records]);

  const filteredRecords = useMemo(() => {
    return records
      .filter(
        (record) =>
          selectedMonth === "all" || getMonthKey(record.date) === selectedMonth,
      )
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [records, selectedMonth]);

  const totalAmount = filteredRecords.reduce(
    (sum, record) => sum + record.invoiceAmount,
    0,
  );

  const settledCount = filteredRecords.filter(
    (record) => record.paymentSettled,
  ).length;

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

  function addRecord(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newRecord: PatientRecord = {
      id: Date.now(),
      registrationNumber: form.registrationNumber.trim(),
      patientNumber: form.patientNumber.trim(),
      gender: form.gender,
      nationality: form.nationality.trim(),
      passportNumber: form.passportNumber.trim(),
      description: form.description.trim(),
      invoiceNumber: form.invoiceNumber.trim(),
      invoiceUploaded: form.invoiceUploaded,
      invoiceAmount: Number(form.invoiceAmount),
      referralPercentage: Number(form.referralPercentage || 0),
      date: form.date,
      paymentSettled: false,
      paymentDate: null,
      createdBy: "Super Admin",
    };

    setRecords((current) => [newRecord, ...current]);
    setSelectedMonth("all");
    setForm({
      registrationNumber: "",
      patientNumber: "",
      gender: "",
      nationality: "",
      passportNumber: "",
      description: "",
      invoiceNumber: "",
      invoiceUploaded: false,
      invoiceAmount: "",
      referralPercentage: "",
      date: new Date().toISOString().split("T")[0],
    });
    setShowAddModal(false);
  }

  const inputClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-[#39875C] focus:ring-4 focus:ring-[#39875C]/10";

  return (
    <main className="min-h-screen bg-background px-4 pb-12 pt-8 text-foreground sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Navigation */}
        <button
          onClick={() => router.push(`/hospital/${params.id}`)}
          className="mb-7 flex items-center gap-2 text-sm font-medium text-muted transition hover:text-foreground"
        >
          <ArrowLeft size={17} />
          {hospital.name}
        </button>

        {/* Heading */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#39875C]">
              <FileText size={15} />
              Hospital management
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Patient records
            </h1>

            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
              <MapPin size={14} />
              {hospital.name} · {hospital.location}
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#26734D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D603F]"
          >
            <Plus size={18} />
            Add new record
          </button>
        </div>

        {/* Summary */}
        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-surface p-5">
            <p className="text-sm text-muted">Total records</p>
            <p className="mt-3 text-3xl font-semibold tabular-nums">
              {filteredRecords.length}
            </p>
            <p className="mt-1 text-xs text-muted">In selected period</p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5">
            <p className="text-sm text-muted">Total invoice amount</p>
            <p className="mt-3 text-3xl font-semibold tabular-nums">
              {formatCurrency(totalAmount)}
            </p>
            <p className="mt-1 text-xs text-muted">In selected period</p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5">
            <p className="text-sm text-muted">Payments settled</p>
            <p className="mt-3 text-3xl font-semibold tabular-nums">
              {settledCount} / {filteredRecords.length}
            </p>
            <p className="mt-1 text-xs text-muted">Settled records</p>
          </div>
        </section>

        {/* Filters and export */}
        <section className="mt-10">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold">All records</h2>
              <p className="mt-1 text-sm text-muted">
                Select a record to view its complete details.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <CalendarDays
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="min-w-44 appearance-none rounded-xl border border-border bg-surface py-2.5 pl-9 pr-9 text-sm outline-none transition focus:border-[#39875C]"
                >
                  <option value="all">All months</option>
                  {months.map((month) => (
                    <option key={month} value={month}>
                      {getMonthLabel(month)}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                />
              </div>

              <button
                onClick={() => alert("Export functionality coming soon.")}
                className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold transition hover:bg-background"
              >
                <Download size={16} />
                Export
              </button>
            </div>
          </div>

          {/* Records list */}
          <div className="space-y-3">
            {filteredRecords.length > 0 ? (
              filteredRecords.map((record) => {
                const isExpanded = expandedRecord === record.id;

                return (
                  <div
                    key={record.id}
                    className="overflow-hidden rounded-2xl border border-border bg-surface transition"
                  >
                    <button
                      onClick={() =>
                        setExpandedRecord(isExpanded ? null : record.id)
                      }
                      className="flex w-full flex-col gap-4 p-5 text-left transition hover:bg-background/40 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#39875C]/10 text-[#39875C]">
                          <Receipt size={19} />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">
                            {record.registrationNumber}
                          </p>
                          <p className="mt-1 text-xs text-muted">
                            {record.patientNumber} · {record.invoiceNumber}
                          </p>
                          <p className="mt-1 text-xs text-muted">
                            {formatDate(record.date)}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                        <span className="text-sm font-semibold tabular-nums">
                          {formatCurrency(record.invoiceAmount)}
                        </span>

                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                            record.invoiceUploaded
                              ? "bg-[#39875C]/10 text-[#39875C]"
                              : "bg-amber-500/10 text-amber-600"
                          }`}
                        >
                          {record.invoiceUploaded
                            ? "Invoice uploaded"
                            : "Invoice missing"}
                        </span>

                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                            record.paymentSettled
                              ? "bg-[#39875C]/10 text-[#39875C]"
                              : "bg-amber-500/10 text-amber-600"
                          }`}
                        >
                          {record.paymentSettled ? "Settled" : "Pending"}
                        </span>

                        {isExpanded ? (
                          <ChevronUp size={18} className="text-muted" />
                        ) : (
                          <ChevronDown size={18} className="text-muted" />
                        )}
                      </div>
                    </button>

                    {/* Expanded details */}
                    {isExpanded && (
                      <div className="border-t border-border bg-background/40 p-5">
                        <div className="grid gap-6 md:grid-cols-2">
                          {/* Patient details */}
                          <div>
                            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                              <UserRound size={16} className="text-[#39875C]" />
                              Patient details
                            </h3>

                            <div className="space-y-3">
                              <Detail
                                label="Patient number"
                                value={record.patientNumber}
                              />
                              <Detail label="Gender" value={record.gender} />
                              <Detail
                                label="Nationality"
                                value={record.nationality}
                              />
                              <Detail
                                label="Passport number"
                                value={record.passportNumber || "Not provided"}
                              />
                            </div>
                          </div>

                          {/* Registration details */}
                          <div>
                            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                              <FileText size={16} className="text-[#39875C]" />
                              Registration details
                            </h3>

                            <div className="space-y-3">
                              <Detail
                                label="Registration number"
                                value={record.registrationNumber}
                              />
                              <Detail
                                label="Registration date"
                                value={formatDate(record.date)}
                              />
                              <Detail
                                label="Created by"
                                value={record.createdBy}
                              />
                            </div>
                          </div>

                          {/* Description */}
                          <div className="md:col-span-2">
                            <h3 className="mb-3 text-sm font-semibold">
                              Description
                            </h3>
                            <div className="rounded-xl border border-border bg-surface p-4 text-sm text-muted">
                              {record.description || "No description provided."}
                            </div>
                          </div>

                          {/* Invoice details */}
                          <div>
                            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                              <Receipt size={16} className="text-[#39875C]" />
                              Invoice details
                            </h3>

                            <div className="space-y-3">
                              <Detail
                                label="Invoice number"
                                value={record.invoiceNumber}
                              />
                              <Detail
                                label="Invoice amount"
                                value={formatCurrency(record.invoiceAmount)}
                              />
                              <Detail
                                label="Referral percentage"
                                value={`${record.referralPercentage}%`}
                              />

                              <div className="flex items-center justify-between gap-3 text-sm">
                                <span className="text-muted">
                                  Invoice document
                                </span>
                                <span
                                  className={`flex items-center gap-1.5 font-medium ${
                                    record.invoiceUploaded
                                      ? "text-[#39875C]"
                                      : "text-amber-600"
                                  }`}
                                >
                                  {record.invoiceUploaded ? (
                                    <CheckCircle2 size={15} />
                                  ) : (
                                    <Upload size={15} />
                                  )}
                                  {record.invoiceUploaded
                                    ? "Uploaded"
                                    : "Not uploaded"}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Payment details */}
                          <div>
                            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                              <CheckCircle2
                                size={16}
                                className="text-[#39875C]"
                              />
                              Payment details
                            </h3>

                            <div className="space-y-3">
                              <div className="flex items-center justify-between gap-3 text-sm">
                                <span className="text-muted">
                                  Payment status
                                </span>
                                <span
                                  className={`font-semibold ${
                                    record.paymentSettled
                                      ? "text-[#39875C]"
                                      : "text-amber-600"
                                  }`}
                                >
                                  {record.paymentSettled
                                    ? "Settled"
                                    : "Pending"}
                                </span>
                              </div>

                              <Detail
                                label="Payment date"
                                value={
                                  record.paymentDate
                                    ? formatDate(record.paymentDate)
                                    : "Not settled"
                                }
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-surface px-5 py-16 text-center">
                <FileText size={28} className="mx-auto text-muted" />
                <p className="mt-3 text-sm font-semibold">No records found</p>
                <p className="mt-1 text-xs text-muted">
                  There are no records for the selected month.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Add record modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setShowAddModal(false);
          }}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-surface p-6 shadow-2xl">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold">Add patient record</h2>
                <p className="mt-1 text-sm text-muted">
                  Create a record for {hospital.name}.
                </p>
              </div>

              <button
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-2 text-muted transition hover:bg-background hover:text-foreground"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={addRecord} className="space-y-6">
              <div>
                <h3 className="mb-3 text-sm font-semibold">Patient details</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Patient number">
                    <input
                      required
                      value={form.patientNumber}
                      onChange={(e) =>
                        setForm({ ...form, patientNumber: e.target.value })
                      }
                      placeholder="PAT-001"
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Gender">
                    <select
                      required
                      value={form.gender}
                      onChange={(e) =>
                        setForm({ ...form, gender: e.target.value })
                      }
                      className={inputClass}
                    >
                      <option value="">Select gender</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                      <option>Prefer not to say</option>
                    </select>
                  </Field>

                  <Field label="Nationality">
                    <input
                      value={form.nationality}
                      onChange={(e) =>
                        setForm({ ...form, nationality: e.target.value })
                      }
                      placeholder="Indian"
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Passport number">
                    <input
                      value={form.passportNumber}
                      onChange={(e) =>
                        setForm({ ...form, passportNumber: e.target.value })
                      }
                      placeholder="Passport number"
                      className={inputClass}
                    />
                  </Field>
                </div>
              </div>

              <div className="border-t border-border pt-5">
                <h3 className="mb-3 text-sm font-semibold">
                  Registration details
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Registration number">
                    <input
                      required
                      value={form.registrationNumber}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          registrationNumber: e.target.value,
                        })
                      }
                      placeholder="REG-2026-001"
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Registration date">
                    <input
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) =>
                        setForm({ ...form, date: e.target.value })
                      }
                      className={inputClass}
                    />
                  </Field>
                </div>

                <Field label="Description">
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    placeholder="Enter details about the patient's visit or treatment..."
                    className={inputClass}
                  />
                </Field>
              </div>

              <div className="border-t border-border pt-5">
                <h3 className="mb-3 text-sm font-semibold">Invoice details</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Invoice number">
                    <input
                      required
                      value={form.invoiceNumber}
                      onChange={(e) =>
                        setForm({ ...form, invoiceNumber: e.target.value })
                      }
                      placeholder="INV-2026-001"
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Invoice amount (₹)">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      required
                      value={form.invoiceAmount}
                      onChange={(e) =>
                        setForm({ ...form, invoiceAmount: e.target.value })
                      }
                      placeholder="25000"
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Referral percentage">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      value={form.referralPercentage}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          referralPercentage: e.target.value,
                        })
                      }
                      placeholder="10"
                      className={inputClass}
                    />
                  </Field>

                  <div className="flex items-end pb-1">
                    <label className="flex cursor-pointer items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={form.invoiceUploaded}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            invoiceUploaded: e.target.checked,
                          })
                        }
                        className="h-4 w-4 accent-[#26734D]"
                      />
                      Invoice document uploaded
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 border-t border-border pt-5">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 rounded-xl border border-border px-4 py-3 text-sm font-semibold transition hover:bg-background"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#26734D] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1D603F]"
                >
                  <Plus size={16} />
                  Create record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="text-muted">{label}</span>
      <span className="text-right font-medium">{value || "—"}</span>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-4">
      <label className="mb-2 block text-sm font-medium">{label}</label>
      {children}
    </div>
  );
}
