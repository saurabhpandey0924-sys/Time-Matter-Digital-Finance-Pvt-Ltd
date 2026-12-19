"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  FolderOpen,
  Lock,
  PlusCircle,
  UploadCloud,
} from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
import { SourceBadge, StatusBadge } from "@/components/StatusBadge";
import { downloadCustomerDocument } from "@/lib/downloads";
import { formatINR } from "@/lib/finance";
import { useLanguage } from "@/lib/i18n";
import { usePortalStore } from "@/lib/store";
import type { ApplicationStatus, DocumentType } from "@/lib/types";

const PIPELINE_STEPS: ApplicationStatus[] = [
  "submitted",
  "kyc_verified",
  "under_review",
  "sanctioned",
  "disbursed",
];

const DOC_TYPE_LABELS: Record<DocumentType, string> = {
  pan_card: "PAN Card Copy",
  aadhaar_front: "Aadhaar Front",
  aadhaar_back: "Aadhaar Back",
  salary_receipt: "Salary Receipt",
  bank_statement: "Bank Statement",
};

export default function CustomerPortalPage() {
  const {
    currentUser,
    applications,
    documents,
    loginAsRole,
    attachDocumentToApplication,
    recordAuditEvent,
  } = usePortalStore();
  const { t } = useLanguage();

  const customerApps = useMemo(() => {
    if (!currentUser) return [];
    const matched = applications.filter(
      (a) =>
        a.customerPhone === currentUser.phone ||
        a.customerEmail.toLowerCase() === currentUser.email.toLowerCase()
    );
    return matched.length > 0 ? matched : applications.slice(0, 1);
  }, [applications, currentUser]);

  const customerDocs = useMemo(() => {
    if (!currentUser) return [];
    const appIds = new Set(customerApps.map((a) => a.id));
    return documents.filter(
      (d) =>
        d.customerPhone === currentUser.phone ||
        (d.applicationId && appIds.has(d.applicationId))
    );
  }, [customerApps, currentUser, documents]);

  if (!currentUser || currentUser.role !== "customer") {
    return (
      <div className="bg-[#F6F8FA] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-md rounded-2xl border border-[#0F2942]/[0.08] bg-white p-8 text-center shadow-[0_8px_24px_rgba(15,41,66,0.05)]">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF6FC] text-[#0284C7]">
            <Lock className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <h1 className="mt-4 text-[22px] font-semibold tracking-[-0.015em] text-[#0F2942]">
            {t.nav.customerPortal}
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-[#5C738A]">
            Sign in to view active loan applications, KYC verification progress,
            and your saved salary receipt vault.
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => loginAsRole("customer")}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#0284C7] px-5 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#0369A1] active:scale-[0.98]"
            >
              <span>Open Customer Portal</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <Link
              href="/login?role=customer"
              className="inline-flex h-10 items-center justify-center rounded-lg border border-[#0F2942]/[0.12] bg-white px-5 text-[14px] font-medium text-[#334E68] transition-colors duration-150 hover:bg-[#F5F8FC]"
            >
              {t.nav.portalLogin}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const primaryApp = customerApps[0];
  const salarySlipCount = customerDocs.filter(
    (d) => d.docType === "salary_receipt"
  ).length;
  const maxEligibleCap = customerApps.reduce(
    (max, app) => Math.max(max, app.eligibleAmount),
    0
  );

  const handleQuickUploadSalary = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !primaryApp) return;
    const reader = new FileReader();
    reader.onload = () => {
      attachDocumentToApplication(primaryApp.id, {
        customerPhone: primaryApp.customerPhone,
        customerPanMasked: primaryApp.panMasked,
        applicationId: primaryApp.id,
        docType: "salary_receipt",
        fileName: file.name,
        mimeType: file.type || "application/pdf",
        fileSizeBytes: file.size,
        uploadedByRole: "customer",
        verified: false,
        dataUrl:
          file.size <= 1_400_000 && typeof reader.result === "string"
            ? reader.result
            : undefined,
        salaryMeta: {
          employerName: "Uploaded via Customer Portal",
          payMonth: "Latest Cycle",
          grossSalary: Math.round(primaryApp.monthlyIncome * 1.15),
          deductions: Math.round(primaryApp.monthlyIncome * 0.15),
          netSalary: primaryApp.monthlyIncome,
        },
      });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  return (
    <PortalShell
      roleLabel="Customer Account"
      userName={currentUser.name}
      userMeta={`${currentUser.phone} • ${currentUser.email}`}
      pageTitle={`${t.portals.customerWelcome} — ${currentUser.name}`}
      pageSubtitle={`Active loan files, KYC readiness scores, and auto-fetchable salary receipts for ${currentUser.phone}`}
      primaryNav={[
        {
          id: "apps",
          label: "Loan applications",
          href: "#applications",
          icon: <FileText className="h-4 w-4" strokeWidth={1.5} />,
          active: true,
          count: customerApps.length,
        },
        {
          id: "vault",
          label: "Salary & KYC vault",
          href: "#vault",
          icon: <FolderOpen className="h-4 w-4" strokeWidth={1.5} />,
          count: customerDocs.length,
        },
      ]}
      headerActions={
        <Link
          href="/apply"
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#0284C7] px-4 text-[13px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#0369A1] active:scale-[0.98]"
        >
          <PlusCircle className="h-4 w-4" strokeWidth={1.5} />
          <span>{t.nav.applyOnline}</span>
        </Link>
      }
    >
      {/* Compact Equal-Height Stat Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#0F2942]/[0.08] bg-white p-5 shadow-[0_1px_2px_rgba(15,41,66,0.04)]">
          <p className="text-[13px] text-[#5C738A]">Active applications</p>
          <p className="mt-2 text-[28px] font-semibold leading-none text-[#0F2942] tabular-nums">
            {customerApps.length}
          </p>
          <p className="mt-2 text-[12px] text-[#5C738A]">
            Synced with credit advisory desk
          </p>
        </div>

        <div className="rounded-xl border border-[#0F2942]/[0.08] bg-white p-5 shadow-[0_1px_2px_rgba(15,41,66,0.04)]">
          <p className="text-[13px] text-[#5C738A]">Highest KYC eligible limit</p>
          <p className="mt-2 text-[28px] font-semibold leading-none text-[#0284C7] tabular-nums">
            {formatINR(maxEligibleCap)}
          </p>
          <p className="mt-2 text-[12px] text-[#5C738A]">
            Based on verified FOIR capacity
          </p>
        </div>

        <div className="rounded-xl border border-[#0F2942]/[0.08] bg-white p-5 shadow-[0_1px_2px_rgba(15,41,66,0.04)]">
          <p className="text-[13px] text-[#5C738A]">Vault salary & KYC files</p>
          <p className="mt-2 text-[28px] font-semibold leading-none text-[#0F2942] tabular-nums">
            {customerDocs.length}
          </p>
          <p className="mt-2 text-[12px] text-[#5C738A] tabular-nums">
            {salarySlipCount} salary receipt(s) ready for auto-fetch
          </p>
        </div>
      </div>

      {/* Applications List */}
      <section id="applications" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-semibold text-[#0F2942]">
            Loan applications
          </h2>
          <span className="font-mono text-[12px] text-[#5C738A] tabular-nums">
            {customerApps.length} record(s)
          </span>
        </div>

        {customerApps.map((app) => {
          const currentIdx = PIPELINE_STEPS.indexOf(app.status);
          return (
            <div
              key={app.id}
              className="rounded-xl border border-[#0F2942]/[0.08] bg-white p-6 shadow-[0_1px_2px_rgba(15,41,66,0.04)]"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#0F2942]/[0.08] pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[13px] font-medium text-[#0284C7]">
                      {app.applicationNo}
                    </span>
                    <StatusBadge status={app.status} />
                    <SourceBadge source={app.source} />
                  </div>
                  <p className="mt-2 text-[18px] font-semibold text-[#0F2942] tabular-nums">
                    {t.loanNames[app.loanCategory]} • {formatINR(app.requestedAmount)}
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="text-[12px] text-[#5C738A]">Smart EMI estimate</p>
                  <p className="mt-0.5 text-[22px] font-semibold text-[#0F2942] tabular-nums">
                    {formatINR(app.estimatedEmi)}/mo
                  </p>
                  <p className="font-mono text-[12px] text-[#0284C7] tabular-nums">
                    {app.interestRate}% p.a. • {app.tenureMonths} mos
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {PIPELINE_STEPS.map((step, idx) => {
                  const completed = app.status !== "rejected" && idx <= currentIdx;
                  return (
                    <div
                      key={step}
                      className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-[12px] font-medium capitalize ${
                        completed
                          ? "border-[#0284C7]/25 bg-[#EEF6FC] text-[#0369A1]"
                          : "border-[#0F2942]/[0.08] bg-[#FAFBFD] text-[#5C738A]"
                      }`}
                    >
                      <CheckCircle2
                        className={`h-3.5 w-3.5 shrink-0 ${
                          completed ? "text-[#0284C7]" : "text-[#CBD5E1]"
                        }`}
                        strokeWidth={1.5}
                      />
                      <span>{step.replace("_", " ")}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 grid grid-cols-2 divide-y divide-[#0F2942]/[0.08] rounded-xl border border-[#0F2942]/[0.08] bg-[#FAFBFD] text-[13px] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                <div className="p-3.5">
                  <span className="text-[12px] text-[#5C738A]">PAN (masked)</span>
                  <p className="mt-0.5 font-mono font-medium text-[#0F2942]">
                    {app.panMasked}
                  </p>
                </div>
                <div className="p-3.5">
                  <span className="text-[12px] text-[#5C738A]">Aadhaar (masked)</span>
                  <p className="mt-0.5 font-mono font-medium text-[#0F2942]">
                    {app.aadhaarMasked}
                  </p>
                </div>
                <div className="p-3.5">
                  <span className="text-[12px] text-[#5C738A]">Max applicable</span>
                  <p className="mt-0.5 font-semibold text-[#0284C7] tabular-nums">
                    {formatINR(app.eligibleAmount)}
                  </p>
                </div>
                <div className="p-3.5">
                  <span className="text-[12px] text-[#5C738A]">Assigned agent</span>
                  <p className="mt-0.5 font-medium text-[#0F2942]">
                    {app.assignedAgentName}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Saved Salary & KYC Vault */}
      <section
        id="vault"
        className="rounded-xl border border-[#0F2942]/[0.08] bg-white p-6 shadow-[0_1px_2px_rgba(15,41,66,0.04)]"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[#0F2942]/[0.08] pb-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-[17px] font-semibold text-[#0F2942]">
              Saved salary receipts & KYC vault ({customerDocs.length})
            </h2>
            <p className="mt-1 text-[13px] text-[#5C738A]">
              Saved payslips are auto-fetched on future applications and visible to your credit advisor
            </p>
          </div>

          {primaryApp && (
            <label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[#0F2942]/[0.12] bg-[#FAFBFD] px-3.5 text-[13px] font-medium text-[#0F2942] transition-colors duration-150 hover:bg-[#EEF3F8]">
              <UploadCloud className="h-4 w-4 text-[#0284C7]" strokeWidth={1.5} />
              <span>Upload salary receipt</span>
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/*"
                onChange={handleQuickUploadSalary}
                className="sr-only"
              />
            </label>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {customerDocs.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-[#0F2942]/[0.08] bg-[#FAFBFD] p-4"
            >
              <div className="flex min-w-0 items-start gap-3">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" strokeWidth={1.5} />
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-medium text-[#0F2942]">
                    {doc.fileName}
                  </p>
                  <p className="text-[12px] text-[#5C738A]">
                    {DOC_TYPE_LABELS[doc.docType]} •{" "}
                    {doc.verified ? "Verified" : "Uploaded"}
                  </p>
                  {doc.salaryMeta && (
                    <p className="mt-1 text-[12px] font-medium text-[#0369A1] tabular-nums">
                      {doc.salaryMeta.payMonth} • Net{" "}
                      {formatINR(doc.salaryMeta.netSalary)}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  downloadCustomerDocument(doc, primaryApp);
                  recordAuditEvent(
                    "DOWNLOAD_DOC",
                    doc.fileName,
                    "Customer downloaded vault copy"
                  );
                }}
                className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-[#0F2942]/[0.12] bg-white px-3 text-[12px] font-medium text-[#0F2942] transition-colors duration-150 hover:bg-[#F5F8FC]"
              >
                <Download className="h-3.5 w-3.5 text-[#5C738A]" strokeWidth={1.5} />
                <span>Download</span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </PortalShell>
  );
}
