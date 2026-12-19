"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ShieldAlert,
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
  const { t, ext } = useLanguage();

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

  const inputCls =
    "mt-1.5 h-10 w-full rounded-lg border border-[#111827]/[0.12] bg-[#F8F9FB] px-3.5 text-[14px] text-[#111827] transition-colors duration-150 focus:border-[#24427A] focus:bg-white focus:outline-none";

  if (submittedApp) {
    return (
      <div className="rounded-2xl border border-[#111827]/[0.08] bg-white p-7 shadow-[0_1px_2px_rgba(17,24,39,0.04)] sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEF2F7] text-[#24427A]">
            <BadgeCheck className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-[12px] font-medium text-[#24427A]">
              {mode === "agent_entry"
                ? ext.form.submittedTagAgent
                : ext.form.submittedTagCustomer}
            </p>
            <h3 className="mt-1 text-[22px] font-semibold tracking-[-0.015em] text-[#111827]">
              {ext.form.referenceId}:{" "}
              <span className="font-mono text-[#24427A]">
                {submittedApp.applicationNo}
              </span>
            </h3>
            <p className="mt-1.5 text-[14px] text-[#374151] tabular-nums">
              {submittedApp.customerName} ({submittedApp.panMasked}) •{" "}
              <strong className="font-medium text-[#111827]">
                {formatINR(submittedApp.estimatedEmi)}
                {ext.form.perMonth}
              </strong>{" "}
              @ {submittedApp.interestRate}% p.a.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 divide-y divide-[#111827]/[0.08] rounded-xl border border-[#111827]/[0.08] bg-[#F8F9FB] text-[13px] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-4">
            <span className="text-[12px] text-[#64748B]">
              {ext.form.requestedAmountLabel.replace("*", "")}
            </span>
            <p className="mt-1 font-semibold text-[#111827] tabular-nums">
              {formatINR(submittedApp.requestedAmount)}
            </p>
          </div>
          <div className="p-4">
            <span className="text-[12px] text-[#64748B]">{ext.form.maxLoanLabel}</span>
            <p className="mt-1 font-semibold text-[#24427A] tabular-nums">
              {formatINR(submittedApp.eligibleAmount)}
            </p>
          </div>
          <div className="p-4">
            <span className="text-[12px] text-[#64748B]">{ext.form.kycPrefix}</span>
            <p className="mt-1 font-semibold text-[#111827] tabular-nums">
              {submittedApp.kycVerifiedScore}%
            </p>
          </div>
          <div className="p-4">
            <span className="text-[12px] text-[#64748B]">{ext.form.salaryCheck}</span>
            <p className="mt-1 font-semibold text-[#111827] tabular-nums">
              {submittedApp.documentIds.length}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={mode === "agent_entry" ? "/agent" : "/customer"}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#24427A] px-5 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#1B325E] active:scale-[0.98]"
          >
            <span>
              {mode === "agent_entry"
                ? ext.form.viewAgentBtn
                : ext.form.trackCustomerBtn}
            </span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmittedApp(null);
              setPendingDocs([]);
              setReusedVaultDocs([]);
            }}
            className="inline-flex h-10 items-center rounded-lg border border-[#111827]/[0.12] px-4 text-[14px] font-medium text-[#374151] transition-colors duration-150 hover:bg-[#F7F8FA]"
          >
            {ext.form.submitAnotherBtn}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8"
    >
      <div className="space-y-8 rounded-2xl border border-[#111827]/[0.08] bg-white p-6 shadow-[0_1px_2px_rgba(17,24,39,0.04)] sm:p-8 lg:col-span-8">
        <div>
          <h3 className="text-[17px] font-semibold text-[#111827]">
            {ext.form.section1Title}
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${mode}-name`} className="block text-[13px] font-medium text-[#111827]">
                {ext.form.fullNameLabel}
              </label>
              <input
                id={`${mode}-name`}
                type="text"
                autoComplete="name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Aarav Deshmukh"
                className={inputCls}
              />
              {fieldErrors.customerName && (
                <p className="mt-1 text-[12px] text-rose-700">{fieldErrors.customerName}</p>
              )}
            </div>

            <div>
              <label htmlFor={`${mode}-phone`} className="block text-[13px] font-medium text-[#111827]">
                {ext.form.mobileLabel}
              </label>
              <input
                id={`${mode}-phone`}
                type="tel"
                autoComplete="tel"
                maxLength={10}
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="9820411223"
                className={`${inputCls} tabular-nums`}
              />
              {fieldErrors.customerPhone && (
                <p className="mt-1 text-[12px] text-rose-700">{fieldErrors.customerPhone}</p>
              )}
            </div>

            <div>
              <label htmlFor={`${mode}-email`} className="block text-[13px] font-medium text-[#111827]">
                {ext.form.emailLabel}
              </label>
              <input
                id={`${mode}-email`}
                type="email"
                autoComplete="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="name@example.com"
                className={inputCls}
              />
              {fieldErrors.customerEmail && (
                <p className="mt-1 text-[12px] text-rose-700">{fieldErrors.customerEmail}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor={`${mode}-age`} className="block text-[13px] font-medium text-[#111827]">
                  {ext.form.ageLabel}
                </label>
                <input
                  id={`${mode}-age`}
                  type="number"
                  min={21}
                  max={70}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className={`${inputCls} tabular-nums`}
                />
                {fieldErrors.age && (
                  <p className="mt-1 text-[12px] text-rose-700">{fieldErrors.age}</p>
                )}
              </div>
              <div>
                <label htmlFor={`${mode}-city`} className="block text-[13px] font-medium text-[#111827]">
                  {ext.form.cityLabel}
                </label>
                <input
                  id={`${mode}-city`}
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className={inputCls}
                />
                {fieldErrors.city && (
                  <p className="mt-1 text-[12px] text-rose-700">{fieldErrors.city}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor={`${mode}-emp`} className="block text-[13px] font-medium text-[#111827]">
                {ext.form.employmentLabel}
              </label>
              <select
                id={`${mode}-emp`}
                value={employmentType}
                onChange={(e) => setEmploymentType(e.target.value as EmploymentType)}
                className={inputCls}
              >
                <option value="salaried">{ext.form.salariedOption}</option>
                <option value="self_employed">{ext.form.selfEmployedOption}</option>
                <option value="business_owner">{ext.form.businessOwnerOption}</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor={`${mode}-income`} className="block text-[13px] font-medium text-[#111827]">
                  {ext.form.monthlyIncomeLabel}
                </label>
                <input
                  id={`${mode}-income`}
                  type="number"
                  min={15000}
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(Math.max(0, Number(e.target.value)))}
                  className={`${inputCls} tabular-nums`}
                />
                {fieldErrors.monthlyIncome && (
                  <p className="mt-1 text-[12px] text-rose-700">{fieldErrors.monthlyIncome}</p>
                )}
              </div>
              <div>
                <label htmlFor={`${mode}-emi`} className="block text-[13px] font-medium text-[#111827]">
                  {ext.form.existingEmiLabel}
                </label>
                <input
                  id={`${mode}-emi`}
                  type="number"
                  min={0}
                  value={existingEmi}
                  onChange={(e) => setExistingEmi(Math.max(0, Number(e.target.value)))}
                  className={`${inputCls} tabular-nums`}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#111827]/[0.08] pt-6">
          <h3 className="text-[17px] font-semibold text-[#111827]">
            {ext.form.section2Title}
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor={`${mode}-cat`} className="block text-[13px] font-medium text-[#111827]">
                {ext.form.loanCategoryLabel}
              </label>
              <select
                id={`${mode}-cat`}
                value={loanCategory}
                onChange={(e) => setLoanCategory(e.target.value as LoanCategorySlug)}
                className={`${inputCls} font-medium`}
              >
                {loanProducts.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {t.loanNames[p.slug]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${mode}-amount`} className="block text-[13px] font-medium text-[#111827]">
                {ext.form.requestedAmountLabel}
              </label>
              <input
                id={`${mode}-amount`}
                type="number"
                min={50000}
                value={requestedAmount}
                onChange={(e) => setRequestedAmount(Math.max(0, Number(e.target.value)))}
                className={`${inputCls} tabular-nums`}
              />
              {fieldErrors.requestedAmount && (
                <p className="mt-1 text-[12px] text-rose-700">{fieldErrors.requestedAmount}</p>
              )}
            </div>

            <div>
              <label htmlFor={`${mode}-tenure`} className="block text-[13px] font-medium text-[#111827]">
                {ext.form.tenureLabel}
              </label>
              <input
                id={`${mode}-tenure`}
                type="number"
                min={6}
                max={360}
                value={tenureMonths}
                onChange={(e) => setTenureMonths(Math.max(6, Number(e.target.value)))}
                className={`${inputCls} tabular-nums`}
              />
              {fieldErrors.tenureMonths && (
                <p className="mt-1 text-[12px] text-rose-700">{fieldErrors.tenureMonths}</p>
              )}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${mode}-pan`} className="block text-[13px] font-medium text-[#111827]">
                {ext.form.panLabel}
              </label>
              <input
                id={`${mode}-pan`}
                type="text"
                maxLength={10}
                value={panNumber}
                onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                placeholder="ABCDE1234F"
                className={`${inputCls} font-mono uppercase`}
              />
              {panCheck.valid ? (
                <p className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium text-[#1B325E]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#24427A]" strokeWidth={1.5} />
                  <span>
                    {ext.form.validPanPrefix} ({panCheck.holderType})
                  </span>
                </p>
              ) : (
                fieldErrors.panNumber && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-rose-700">
                    <ShieldAlert className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{fieldErrors.panNumber}</span>
                  </p>
                )
              )}
            </div>

            <div>
              <label htmlFor={`${mode}-aadhaar`} className="block text-[13px] font-medium text-[#111827]">
                {ext.form.aadhaarLabel}
              </label>
              <input
                id={`${mode}-aadhaar`}
                type="text"
                inputMode="numeric"
                maxLength={14}
                value={aadhaarNumber}
                onChange={(e) => setAadhaarNumber(e.target.value.replace(/[^\d\s-]/g, ""))}
                placeholder="999911112226"
                className={`${inputCls} font-mono`}
              />
              {aadhaarCheck.valid ? (
                <p className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium text-[#1B325E]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#24427A]" strokeWidth={1.5} />
                  <span>
                    {ext.form.uidaiVerifiedPrefix} • {aadhaarCheck.masked}
                  </span>
                </p>
              ) : (
                fieldErrors.aadhaarNumber && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-rose-700">
                    <ShieldAlert className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{fieldErrors.aadhaarNumber}</span>
                  </p>
                )
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-[#111827]/[0.08] pt-6">
          <h3 className="mb-3 text-[17px] font-semibold text-[#111827]">
            {ext.form.section3Title}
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
            <label htmlFor="agent-notes" className="block text-[13px] font-medium text-[#111827]">
              {ext.form.agentNotesLabel}
            </label>
            <textarea
              id="agent-notes"
              rows={2}
              value={agentNotes}
              onChange={(e) => setAgentNotes(e.target.value)}
              placeholder={ext.form.agentNotesPlaceholder}
              className="mt-1.5 w-full rounded-lg border border-[#111827]/[0.12] bg-[#F8F9FB] px-3.5 py-2.5 text-[14px] text-[#111827] focus:border-[#24427A] focus:bg-white focus:outline-none"
            />
          </div>
        )}

        <div className="space-y-4 border-t border-[#111827]/[0.08] pt-5">
          <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-relaxed text-[#374151]">
            <input
              type="checkbox"
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-[#111827]/20 text-[#24427A]"
            />
            <span>
              {ext.form.consentPrefix}{" "}
              <Link href="/privacy-policy" className="font-medium text-[#24427A] underline">
                {ext.form.privacyLink}
              </Link>{" "}
              {ext.form.andWord}{" "}
              <Link href="/terms" className="font-medium text-[#24427A] underline">
                {ext.form.termsLink}
              </Link>
              .
            </span>
          </label>
          {fieldErrors.consentAccepted && (
            <p className="text-[12px] text-rose-700">{fieldErrors.consentAccepted}</p>
          )}

          <button
            type="submit"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#24427A] px-6 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#1B325E] active:scale-[0.98]"
          >
            <span>
              {mode === "agent_entry"
                ? ext.form.submitAgentBtn
                : ext.form.submitOnlineBtn}
            </span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <aside className="lg:col-span-4">
        <div className="sticky top-24 rounded-2xl border border-[#111827]/[0.08] bg-white p-6 text-[#111827] shadow-[0_8px_24px_rgba(17,24,39,0.05)]">
          <div className="flex items-center justify-between border-b border-[#111827]/[0.08] pb-4">
            <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#111827]">
              <span className="h-2 w-2 rounded-full bg-[#24427A]" aria-hidden="true" />
              <span>{ext.form.previewTitle}</span>
            </span>
            <span className="font-mono text-[12px] font-medium text-[#64748B] tabular-nums">
              {ext.form.kycPrefix} {liveEligibility.kycReadinessScore}%
            </span>
          </div>

          <div className="mt-5 space-y-5 border-b border-[#111827]/[0.08] pb-5">
            <div>
              <p className="text-[12px] text-[#64748B]">{ext.form.smartEmiLabel}</p>
              <p className="mt-1 text-[28px] font-semibold leading-none tracking-[-0.02em] text-[#111827] tabular-nums">
                {formatINR(liveEligibility.estimatedEmi)}
                <span className="text-[13px] font-normal text-[#64748B]">
                  {" "}
                  {ext.form.perMonth}
                </span>
              </p>
              <p className="mt-1.5 font-mono text-[12px] font-medium text-[#24427A] tabular-nums">
                {liveEligibility.smartInterestRate}% p.a. • {t.loanNames[product.slug]}
              </p>
            </div>

            <div>
              <p className="text-[12px] text-[#64748B]">{ext.form.maxLoanLabel}</p>
              <p className="mt-1 text-[24px] font-semibold leading-none tracking-[-0.015em] text-[#1B325E] tabular-nums">
                {formatINR(liveEligibility.maxEligibleAmount)}
              </p>
              <p className="mt-1.5 text-[12px] text-[#64748B] tabular-nums">
                {ext.form.foirUsedLabel}: {liveEligibility.foirUsedPercent}% (Cap{" "}
                {Math.round(product.maxFoir * 100)}%)
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-2.5 text-[13px] text-[#374151]">
            <div className="flex items-center justify-between">
              <span>{ext.form.panCheck}</span>
              <span className={panCheck.valid ? "font-medium text-[#24427A]" : "text-[#64748B]"}>
                {panCheck.valid ? ext.form.verifiedFormat : ext.form.pending}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>{ext.form.aadhaarCheck}</span>
              <span
                className={`font-mono text-[12px] ${
                  aadhaarCheck.valid ? "font-medium text-[#24427A]" : "text-[#64748B]"
                }`}
              >
                {aadhaarCheck.valid ? aadhaarCheck.masked : ext.form.pending}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>{ext.form.salaryCheck}</span>
              <span className={hasSalaryDoc ? "font-medium text-[#24427A]" : "text-[#64748B]"}>
                {hasSalaryDoc ? ext.form.attachedOrFetched : ext.form.optionalBoost}
              </span>
            </div>
          </div>
        </div>
      </aside>
    </form>
  );
}
