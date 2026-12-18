"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import {
  DocumentUploadWidget,
  type PendingUploadDoc,
} from "@/components/DocumentUploadWidget";
import {
  calculateSmartEligibility,
  formatINR,
  validateAadhaar,
  validatePan,
} from "@/lib/finance";
import { useLanguage } from "@/lib/i18n";
import { usePortalStore } from "@/lib/store";
import type {
  ApplicationSource,
  CustomerDocument,
  EmploymentType,
  LoanApplication,
  LoanCategorySlug,
} from "@/lib/types";
import { loanApplicationSchema } from "@/lib/validation";

interface LoanApplicationFormProps {
  mode: ApplicationSource;
  initialValues?: {
    loanCategory?: LoanCategorySlug;
    requestedAmount?: number;
    tenureMonths?: number;
    monthlyIncome?: number;
    existingEmi?: number;
    employmentType?: EmploymentType;
    panNumber?: string;
  };
  onSubmitted?: (app: LoanApplication) => void;
}

export function LoanApplicationForm({
  mode,
  initialValues,
  onSubmitted,
}: LoanApplicationFormProps) {
  const { loanProducts, submitLoanApplication, loginAsRole, currentUser } =
    usePortalStore();
  const { t } = useLanguage();

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [age, setAge] = useState<number>(30);
  const [city, setCity] = useState("Mumbai");
  const [employmentType, setEmploymentType] = useState<EmploymentType>(
    initialValues?.employmentType ?? "salaried"
  );
  const [monthlyIncome, setMonthlyIncome] = useState<number>(
    initialValues?.monthlyIncome ?? 75000
  );
  const [existingEmi, setExistingEmi] = useState<number>(
    initialValues?.existingEmi ?? 0
  );
  const [panNumber, setPanNumber] = useState(initialValues?.panNumber ?? "");
  const [aadhaarNumber, setAadhaarNumber] = useState("");
  const [loanCategory, setLoanCategory] = useState<LoanCategorySlug>(
    initialValues?.loanCategory ?? "personal"
  );
  const [requestedAmount, setRequestedAmount] = useState<number>(
    initialValues?.requestedAmount ?? 600000
  );
  const [tenureMonths, setTenureMonths] = useState<number>(
    initialValues?.tenureMonths ?? 36
  );
  const [agentNotes, setAgentNotes] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [pendingDocs, setPendingDocs] = useState<PendingUploadDoc[]>([]);
  const [reusedVaultDocs, setReusedVaultDocs] = useState<CustomerDocument[]>([]);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submittedApp, setSubmittedApp] = useState<LoanApplication | null>(null);

  const product = useMemo(
    () => loanProducts.find((p) => p.slug === loanCategory) ?? loanProducts[0]!,
    [loanProducts, loanCategory]
  );

  const panCheck = useMemo(() => validatePan(panNumber), [panNumber]);
  const aadhaarCheck = useMemo(
    () =>
      aadhaarNumber.trim()
        ? validateAadhaar(aadhaarNumber)
        : { valid: false, digits: "", masked: "", error: undefined },
    [aadhaarNumber]
  );

  const hasSalaryDoc =
    pendingDocs.some((d) => d.docType === "salary_receipt") ||
    reusedVaultDocs.some((d) => d.docType === "salary_receipt");

  const liveEligibility = useMemo(
    () =>
      calculateSmartEligibility(
        {
          loanCategory,
          employmentType,
          monthlyIncome,
          existingEmi,
          requestedAmount,
          tenureMonths,
          panValid: panCheck.valid,
          aadhaarValid: aadhaarCheck.valid,
          salarySlipAttached: hasSalaryDoc,
        },
        product
      ),
    [
      loanCategory,
      employmentType,
      monthlyIncome,
      existingEmi,
      requestedAmount,
      tenureMonths,
      panCheck.valid,
      aadhaarCheck.valid,
      hasSalaryDoc,
      product,
    ]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});

    const parsed = loanApplicationSchema.safeParse({
      customerName,
      customerEmail,
      customerPhone,
      age,
      city,
      employmentType,
      monthlyIncome,
      existingEmi,
      panNumber,
      aadhaarNumber,
      loanCategory,
      requestedAmount,
      tenureMonths,
      consentAccepted,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      return;
    }

    const created = submitLoanApplication({
      source: mode,
      customerName: parsed.data.customerName,
      customerEmail: parsed.data.customerEmail,
      customerPhone: parsed.data.customerPhone,
      age: parsed.data.age,
      city: parsed.data.city,
      employmentType: parsed.data.employmentType,
      monthlyIncome: parsed.data.monthlyIncome,
      existingEmi: parsed.data.existingEmi,
      panNumber: parsed.data.panNumber,
      aadhaarNumber: parsed.data.aadhaarNumber,
      loanCategory: parsed.data.loanCategory,
      requestedAmount: parsed.data.requestedAmount,
      tenureMonths: parsed.data.tenureMonths,
      agentNotes: mode === "agent_entry" ? agentNotes : undefined,
      attachedDocuments: pendingDocs.map((d) => ({
        docType: d.docType,
        fileName: d.fileName,
        mimeType: d.mimeType,
        fileSizeBytes: d.fileSizeBytes,
        dataUrl: d.dataUrl,
        salaryMeta: d.salaryMeta,
      })),
      reusedDocumentIds: reusedVaultDocs.map((d) => d.id),
    });

    if (mode === "online" && !currentUser) {
      loginAsRole("customer", {
        name: created.customerName,
        email: created.customerEmail,
        phone: created.customerPhone,
      });
    }

    setSubmittedApp(created);
    onSubmitted?.(created);
  };

  if (submittedApp) {
    return (
      <div className="rounded-2xl border border-[#BAE6FD] bg-white p-8 shadow-sm sm:p-10">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0284C7]">
            <BadgeCheck className="h-7 w-7" />
          </div>
          <div>
            <span className="inline-block rounded-full bg-[#F0F7FF] px-3.5 py-1 text-xs font-bold text-[#0369A1]">
              {mode === "agent_entry"
                ? "Agent Entry Saved to CRM"
                : "Application Submitted & Synced to Credit Desk"}
            </span>
            <h3 className="mt-2.5 text-2xl font-bold text-[#0F2942]">
              Reference ID:{" "}
              <span className="text-[#0284C7]">{submittedApp.applicationNo}</span>
            </h3>
            <p className="mt-1.5 text-sm text-[#47637E]">
              Applicant <strong>{submittedApp.customerName}</strong> (
              {submittedApp.panMasked}) • Estimated EMI{" "}
              <strong className="text-[#0F2942]">
                {formatINR(submittedApp.estimatedEmi)}/mo
              </strong>{" "}
              at {submittedApp.interestRate}% p.a.
            </p>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 rounded-xl border border-[#DCEBFA] bg-[#F4F9FF] p-5 text-xs sm:grid-cols-4">
          <div>
            <span className="text-[#47637E]">Requested Amount</span>
            <p className="mt-1 text-sm font-bold text-[#0F2942]">
              {formatINR(submittedApp.requestedAmount)}
            </p>
          </div>
          <div>
            <span className="text-[#47637E]">Max KYC Eligible</span>
            <p className="mt-1 text-sm font-bold text-[#0369A1]">
              {formatINR(submittedApp.eligibleAmount)}
            </p>
          </div>
          <div>
            <span className="text-[#47637E]">KYC Readiness</span>
            <p className="mt-1 text-sm font-bold text-[#0F2942]">
              {submittedApp.kycVerifiedScore}%
            </p>
          </div>
          <div>
            <span className="text-[#47637E]">Documents Attached</span>
            <p className="mt-1 text-sm font-bold text-[#0F2942]">
              {submittedApp.documentIds.length} File(s)
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href={mode === "agent_entry" ? "/agent" : "/customer"}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0284C7] px-6 py-3 text-sm font-bold text-white hover:bg-[#0369A1]"
          >
            <span>
              {mode === "agent_entry"
                ? "View in Agent Dashboard"
                : "Track in Customer Portal"}
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmittedApp(null);
              setPendingDocs([]);
              setReusedVaultDocs([]);
            }}
            className="rounded-xl border border-[#BAE6FD] px-5 py-3 text-sm font-semibold text-[#0369A1] hover:bg-[#F0F7FF]"
          >
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="space-y-8 rounded-2xl border border-[#DCEBFA] bg-white p-6 shadow-sm sm:p-9 lg:col-span-8">
        <div>
          <h3 className="text-lg font-bold text-[#0F2942]">
            1. Applicant & Income Details
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${mode}-name`} className="block text-xs font-bold text-[#0F2942]">
                Full Name (as per PAN)*
              </label>
              <input
                id={`${mode}-name`}
                type="text"
                autoComplete="name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Aarav Deshmukh"
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
              />
              {fieldErrors.customerName && (
                <p className="mt-1 text-xs text-rose-700">{fieldErrors.customerName}</p>
              )}
            </div>

            <div>
              <label htmlFor={`${mode}-phone`} className="block text-xs font-bold text-[#0F2942]">
                10-Digit Mobile Number*
              </label>
              <input
                id={`${mode}-phone`}
                type="tel"
                autoComplete="tel"
                maxLength={10}
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="9820411223"
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
              />
              {fieldErrors.customerPhone && (
                <p className="mt-1 text-xs text-rose-700">{fieldErrors.customerPhone}</p>
              )}
            </div>

            <div>
              <label htmlFor={`${mode}-email`} className="block text-xs font-bold text-[#0F2942]">
                Email Address*
              </label>
              <input
                id={`${mode}-email`}
                type="email"
                autoComplete="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="name@example.com"
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
              />
              {fieldErrors.customerEmail && (
                <p className="mt-1 text-xs text-rose-700">{fieldErrors.customerEmail}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label htmlFor={`${mode}-age`} className="block text-xs font-bold text-[#0F2942]">
                  Age*
                </label>
                <input
                  id={`${mode}-age`}
                  type="number"
                  min={21}
                  max={70}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
                {fieldErrors.age && (
                  <p className="mt-1 text-xs text-rose-700">{fieldErrors.age}</p>
                )}
              </div>
              <div>
                <label htmlFor={`${mode}-city`} className="block text-xs font-bold text-[#0F2942]">
                  City*
                </label>
                <input
                  id={`${mode}-city`}
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
                {fieldErrors.city && (
                  <p className="mt-1 text-xs text-rose-700">{fieldErrors.city}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor={`${mode}-emp`} className="block text-xs font-bold text-[#0F2942]">
                Employment Profile*
              </label>
              <select
                id={`${mode}-emp`}
                value={employmentType}
                onChange={(e) => setEmploymentType(e.target.value as EmploymentType)}
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
              >
                <option value="salaried">Salaried Employee</option>
                <option value="self_employed">Self-Employed Professional</option>
                <option value="business_owner">Business Owner / MSME</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label htmlFor={`${mode}-income`} className="block text-xs font-bold text-[#0F2942]">
                  Monthly Income (₹)*
                </label>
                <input
                  id={`${mode}-income`}
                  type="number"
                  min={15000}
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(Math.max(0, Number(e.target.value)))}
                  className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
                {fieldErrors.monthlyIncome && (
                  <p className="mt-1 text-xs text-rose-700">{fieldErrors.monthlyIncome}</p>
                )}
              </div>
              <div>
                <label htmlFor={`${mode}-emi`} className="block text-xs font-bold text-[#0F2942]">
                  Existing EMIs (₹)
                </label>
                <input
                  id={`${mode}-emi`}
                  type="number"
                  min={0}
                  value={existingEmi}
                  onChange={(e) => setExistingEmi(Math.max(0, Number(e.target.value)))}
                  className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E6F1FD] pt-6">
          <h3 className="text-lg font-bold text-[#0F2942]">
            2. Loan Selection & Mandatory KYC
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor={`${mode}-cat`} className="block text-xs font-bold text-[#0F2942]">
                Loan Category*
              </label>
              <select
                id={`${mode}-cat`}
                value={loanCategory}
                onChange={(e) => setLoanCategory(e.target.value as LoanCategorySlug)}
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm font-semibold text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
              >
                {loanProducts.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {t.loanNames[p.slug]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${mode}-amount`} className="block text-xs font-bold text-[#0F2942]">
                Requested Amount (₹)*
              </label>
              <input
                id={`${mode}-amount`}
                type="number"
                min={50000}
                value={requestedAmount}
                onChange={(e) => setRequestedAmount(Math.max(0, Number(e.target.value)))}
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
              />
              {fieldErrors.requestedAmount && (
                <p className="mt-1 text-xs text-rose-700">{fieldErrors.requestedAmount}</p>
              )}
            </div>

            <div>
              <label htmlFor={`${mode}-tenure`} className="block text-xs font-bold text-[#0F2942]">
                Tenure (Months)*
              </label>
              <input
                id={`${mode}-tenure`}
                type="number"
                min={6}
                max={360}
                value={tenureMonths}
                onChange={(e) => setTenureMonths(Math.max(6, Number(e.target.value)))}
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
              />
              {fieldErrors.tenureMonths && (
                <p className="mt-1 text-xs text-rose-700">{fieldErrors.tenureMonths}</p>
              )}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${mode}-pan`} className="block text-xs font-bold text-[#0F2942]">
                PAN Card Number*
              </label>
              <input
                id={`${mode}-pan`}
                type="text"
                maxLength={10}
                value={panNumber}
                onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                placeholder="ABCDE1234F"
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm uppercase text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
              />
              {panCheck.valid ? (
                <p className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-[#0369A1]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0284C7]" />
                  <span>Valid {panCheck.holderType} PAN</span>
                </p>
              ) : (
                fieldErrors.panNumber && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-700">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    <span>{fieldErrors.panNumber}</span>
                  </p>
                )
              )}
            </div>

            <div>
              <label htmlFor={`${mode}-aadhaar`} className="block text-xs font-bold text-[#0F2942]">
                12-Digit Aadhaar Number* (Masked Automatically)
              </label>
              <input
                id={`${mode}-aadhaar`}
                type="text"
                inputMode="numeric"
                maxLength={14}
                value={aadhaarNumber}
                onChange={(e) => setAadhaarNumber(e.target.value.replace(/[^\d\s-]/g, ""))}
                placeholder="999911112226"
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
              />
              {aadhaarCheck.valid ? (
                <p className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-[#0369A1]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0284C7]" />
                  <span>UIDAI Checksum Verified • Stored as {aadhaarCheck.masked}</span>
                </p>
              ) : (
                fieldErrors.aadhaarNumber && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-700">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    <span>{fieldErrors.aadhaarNumber}</span>
                  </p>
                )
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-[#E6F1FD] pt-6">
          <h3 className="mb-4 text-lg font-bold text-[#0F2942]">
            3. Upload or Auto-Fetch Salary Receipts & KYC Documents
          </h3>
          <DocumentUploadWidget
            customerPhone={customerPhone}
            customerPan={panNumber}
            monthlyIncomeHint={monthlyIncome}
            pendingDocs={pendingDocs}
            reusedVaultDocs={reusedVaultDocs}
            onAddPendingDoc={(doc) => setPendingDocs((prev) => [...prev, doc])}
            onRemovePendingDoc={(tempId) =>
              setPendingDocs((prev) => prev.filter((d) => d.tempId !== tempId))
            }
            onSetReusedVaultDocs={setReusedVaultDocs}
          />
        </div>

        {mode === "agent_entry" && (
          <div>
            <label htmlFor="agent-notes" className="block text-xs font-bold text-[#0F2942]">
              Agent Verification / Desk Notes
            </label>
            <textarea
              id="agent-notes"
              rows={2}
              value={agentNotes}
              onChange={(e) => setAgentNotes(e.target.value)}
              placeholder="Walk-in branch notes, employer verification remarks..."
              className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
            />
          </div>
        )}

        <div className="space-y-4 border-t border-[#E6F1FD] pt-5">
          <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#47637E]">
            <input
              type="checkbox"
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#BAE6FD] text-[#0284C7]"
            />
            <span>
              I confirm the applicant consents to PAN, masked Aadhaar, and Salary
              Receipt verification per Time Matter Digital Finance Pvt. Ltd.{" "}
              <Link href="/privacy-policy" className="font-semibold text-[#0284C7] underline">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link href="/terms" className="font-semibold text-[#0284C7] underline">
                Terms
              </Link>
              .
            </span>
          </label>
          {fieldErrors.consentAccepted && (
            <p className="text-xs text-rose-700">{fieldErrors.consentAccepted}</p>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-6 py-4 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0369A1]"
          >
            <span>
              {mode === "agent_entry"
                ? "Save Customer Entry to Agent Dashboard"
                : "Submit Loan Application Now"}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <aside className="lg:col-span-4">
        <div className="sticky top-24 rounded-2xl border border-[#BAE6FD] bg-gradient-to-b from-[#F0F7FF] via-white to-[#E6F2FF] p-7 text-[#0F2942] shadow-md">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-white px-3 py-1 text-xs font-bold text-[#0369A1]">
              <Sparkles className="h-3.5 w-3.5 text-[#0284C7]" />
              <span>Live Underwriting Preview</span>
            </span>
            <span className="text-xs font-bold text-[#0369A1]">
              {liveEligibility.kycReadinessScore}% KYC
            </span>
          </div>

          <div className="mt-6 space-y-5 border-b border-[#BAE6FD] pb-6">
            <div>
              <p className="text-xs font-semibold text-[#47637E]">Smart EMI Estimate</p>
              <p className="mt-1 text-3xl font-bold text-[#0F2942] tabular-nums">
                {formatINR(liveEligibility.estimatedEmi)}
                <span className="text-xs font-normal text-[#47637E]"> /mo</span>
              </p>
              <p className="mt-1 text-xs font-bold text-[#0284C7]">
                Rate: {liveEligibility.smartInterestRate}% p.a. ({t.loanNames[product.slug]})
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#47637E]">
                Maximum Applicable Loan
              </p>
              <p className="mt-1 text-2xl font-bold text-[#0369A1] tabular-nums">
                {formatINR(liveEligibility.maxEligibleAmount)}
              </p>
              <p className="mt-1 text-[11px] text-[#47637E]">
                FOIR Used: {liveEligibility.foirUsedPercent}% (Cap{" "}
                {Math.round(product.maxFoir * 100)}%)
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-2.5 text-xs text-[#33516E]">
            <div className="flex items-center justify-between">
              <span>PAN Check</span>
              <span className={panCheck.valid ? "font-bold text-[#0284C7]" : "text-[#47637E]"}>
                {panCheck.valid ? "Verified Format" : "Pending"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Aadhaar Checksum</span>
              <span className={aadhaarCheck.valid ? "font-bold text-[#0284C7]" : "text-[#47637E]"}>
                {aadhaarCheck.valid ? aadhaarCheck.masked : "Pending"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Salary Receipts</span>
              <span className={hasSalaryDoc ? "font-bold text-[#0284C7]" : "text-[#47637E]"}>
                {hasSalaryDoc ? "Attached / Fetched" : "Optional boost"}
              </span>
            </div>
          </div>
        </div>
      </aside>
    </form>
  );
}
