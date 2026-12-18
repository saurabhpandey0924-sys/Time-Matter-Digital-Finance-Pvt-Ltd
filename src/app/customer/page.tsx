"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  Lock,
  PlusCircle,
  ShieldCheck,
  UploadCloud,
} from "lucide-react";
import { SourceBadge, StatusBadge } from "@/components/StatusBadge";
import { downloadCustomerDocument } from "@/lib/downloads";
import { formatINR } from "@/lib/finance";
import { useLanguage } from "@/lib/i18n";
import { usePortalStore } from "@/lib/store";
import type { ApplicationStatus } from "@/lib/types";

const PIPELINE_STEPS: ApplicationStatus[] = [
  "submitted",
  "kyc_verified",
  "under_review",
  "sanctioned",
  "disbursed",
];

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
      <div className="mx-auto max-w-xl px-5 py-20 text-center sm:px-8">
        <div className="rounded-2xl border border-[#DCEBFA] bg-white p-9 shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0284C7]">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#0F2942]">
            {t.nav.customerPortal}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#47637E]">
            Sign in to your Customer Portal to track loan progress, KYC
            verification readiness, and your saved salary receipt vault.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => loginAsRole("customer")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-6 py-3 text-sm font-bold text-white hover:bg-[#0369A1]"
            >
              <span>Access Customer Portal</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href="/login?role=customer"
              className="rounded-xl border border-[#BAE6FD] px-6 py-3 text-sm font-semibold text-[#0369A1] hover:bg-[#F0F7FF]"
            >
              {t.nav.portalLogin}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const primaryApp = customerApps[0];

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
    <div className="bg-gradient-to-b from-[#F0F7FF] via-white to-white">
      <div className="mx-auto max-w-7xl space-y-10 px-5 py-12 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#DCEBFA] bg-white p-7 shadow-xs sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-3.5 py-1 text-xs font-bold text-[#0369A1]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0284C7]" />
              <span>Authenticated Customer Account</span>
            </span>
            <h1 className="mt-2.5 text-2xl font-bold text-[#0F2942] sm:text-3xl">
              {t.portals.customerWelcome}, {currentUser.name}
            </h1>
            <p className="mt-1 text-xs text-[#47637E]">
              Phone: {currentUser.phone} • Email: {currentUser.email}
            </p>
          </div>
          <Link
            href="/apply"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-5 py-3 text-sm font-bold text-white hover:bg-[#0369A1]"
          >
            <PlusCircle className="h-4 w-4" />
            <span>{t.nav.applyOnline}</span>
          </Link>
        </div>

        <div className="space-y-5">
          <h2 className="text-xl font-bold text-[#0F2942]">
            Your Loan Applications ({customerApps.length})
          </h2>
          {customerApps.map((app) => {
            const currentIdx = PIPELINE_STEPS.indexOf(app.status);
            return (
              <div
                key={app.id}
                className="rounded-2xl border border-[#DCEBFA] bg-white p-6 shadow-xs sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E6F1FD] pb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[#0284C7]">
                        {app.applicationNo}
                      </span>
                      <StatusBadge status={app.status} />
                      <SourceBadge source={app.source} />
                    </div>
                    <p className="mt-1.5 text-lg font-bold capitalize text-[#0F2942]">
                      {t.loanNames[app.loanCategory]} • Requested{" "}
                      {formatINR(app.requestedAmount)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#47637E]">Smart EMI Estimate</p>
                    <p className="text-xl font-bold text-[#0F2942]">
                      {formatINR(app.estimatedEmi)}/mo
                    </p>
                    <p className="text-xs font-semibold text-[#0284C7]">
                      @ {app.interestRate}% • {app.tenureMonths} mos
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {PIPELINE_STEPS.map((step, idx) => {
                    const completed = app.status !== "rejected" && idx <= currentIdx;
                    return (
                      <div
                        key={step}
                        className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold capitalize ${
                          completed
                            ? "border-[#7DD3FC] bg-[#E0F2FE] text-[#0369A1]"
                            : "border-[#DCEBFA] bg-[#F8FBFF] text-[#64748B]"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <CheckCircle2
                            className={`h-3.5 w-3.5 ${
                              completed ? "text-[#0284C7]" : "text-[#CBD5E1]"
                            }`}
                          />
                          <span>{step.replace("_", " ")}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl border border-[#E6F1FD] bg-[#F4F9FF] p-4 text-xs sm:grid-cols-4">
                  <div>
                    <span className="text-[#47637E]">PAN (Masked)</span>
                    <p className="mt-0.5 font-bold text-[#0F2942]">{app.panMasked}</p>
                  </div>
                  <div>
                    <span className="text-[#47637E]">Aadhaar (Masked)</span>
                    <p className="mt-0.5 font-bold text-[#0F2942]">
                      {app.aadhaarMasked}
                    </p>
                  </div>
                  <div>
                    <span className="text-[#47637E]">Max Applicable</span>
                    <p className="mt-0.5 font-bold text-[#0369A1]">
                      {formatINR(app.eligibleAmount)}
                    </p>
                  </div>
                  <div>
                    <span className="text-[#47637E]">Assigned Agent</span>
                    <p className="mt-0.5 font-semibold text-[#0F2942]">
                      {app.assignedAgentName}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-[#DCEBFA] bg-white p-6 shadow-xs sm:p-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-[#0F2942]">
                Your Saved Salary Receipts & KYC Vault ({customerDocs.length})
              </h2>
              <p className="mt-1 text-xs text-[#47637E]">
                Saved salary slips are automatically fetched for future loans and
                available to your assigned credit agent.
              </p>
            </div>

            {primaryApp && (
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#BAE6FD] bg-[#F0F7FF] px-4 py-2.5 text-xs font-bold text-[#0369A1] hover:bg-[#E0F2FE]">
                <UploadCloud className="h-4 w-4 text-[#0284C7]" />
                <span>Upload New Salary Receipt</span>
                <input
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/*"
                  onChange={handleQuickUploadSalary}
                  className="sr-only"
                />
              </label>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {customerDocs.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-[#DCEBFA] bg-[#F8FBFF] p-4"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#0F2942]">
                      {doc.fileName}
                    </p>
                    <p className="text-xs text-[#47637E]">
                      {doc.docType.replace("_", " ").toUpperCase()} •{" "}
                      {doc.verified ? "Verified" : "Uploaded"}
                    </p>
                    {doc.salaryMeta && (
                      <p className="mt-1 text-xs font-semibold text-[#0369A1]">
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
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#BAE6FD] bg-white px-3.5 py-2 text-xs font-bold text-[#0369A1] hover:bg-[#F0F7FF]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
