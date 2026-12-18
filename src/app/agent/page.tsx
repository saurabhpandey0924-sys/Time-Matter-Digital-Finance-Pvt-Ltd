"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FileText,
  FolderSync,
  Lock,
  Search,
  UserPlus,
  X,
} from "lucide-react";
import { LoanApplicationForm } from "@/components/LoanApplicationForm";
import { SourceBadge, StatusBadge } from "@/components/StatusBadge";
import {
  downloadCustomerDocument,
  downloadCustomerDossier,
  exportApplicationsCsv,
} from "@/lib/downloads";
import { formatINR } from "@/lib/finance";
import { useLanguage } from "@/lib/i18n";
import { usePortalStore } from "@/lib/store";
import type {
  ApplicationSource,
  ApplicationStatus,
  LoanApplication,
  LoanCategorySlug,
} from "@/lib/types";

export default function AgentDashboardPage() {
  const {
    currentUser,
    applications,
    documents,
    loginAsRole,
    updateApplicationStatus,
    fetchCustomerVaultDocs,
    recordAuditEvent,
  } = usePortalStore();
  const { t } = useLanguage();

  const [activeTab, setActiveTab] = useState<"leads" | "fill_up">("leads");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"all" | LoanCategorySlug>("all");
  const [sourceFilter, setSourceFilter] = useState<"all" | ApplicationSource>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | ApplicationStatus>("all");

  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [editStatus, setEditStatus] = useState<ApplicationStatus>("kyc_verified");
  const [editNotes, setEditNotes] = useState("");
  const [saveToast, setSaveToast] = useState("");

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return applications.filter((app) => {
      if (categoryFilter !== "all" && app.loanCategory !== categoryFilter) return false;
      if (sourceFilter !== "all" && app.source !== sourceFilter) return false;
      if (statusFilter !== "all" && app.status !== statusFilter) return false;
      if (!q) return true;
      return (
        app.customerName.toLowerCase().includes(q) ||
        app.applicationNo.toLowerCase().includes(q) ||
        app.customerPhone.includes(q) ||
        app.panMasked.toLowerCase().includes(q) ||
        app.city.toLowerCase().includes(q)
      );
    });
  }, [applications, categoryFilter, searchQuery, sourceFilter, statusFilter]);

  const selectedApp: LoanApplication | null = useMemo(
    () => applications.find((a) => a.id === selectedAppId) ?? null,
    [applications, selectedAppId]
  );

  const selectedAppDocs = useMemo(() => {
    if (!selectedApp) return [];
    const directIds = new Set(selectedApp.documentIds);
    const vaultMatches = fetchCustomerVaultDocs(selectedApp.customerPhone);
    const mergedMap = new Map<string, (typeof documents)[number]>();
    for (const d of documents) {
      if (directIds.has(d.id) || d.applicationId === selectedApp.id) {
        mergedMap.set(d.id, d);
      }
    }
    for (const d of vaultMatches) {
      if (!mergedMap.has(d.id)) mergedMap.set(d.id, d);
    }
    return Array.from(mergedMap.values());
  }, [documents, fetchCustomerVaultDocs, selectedApp]);

  const metrics = useMemo(() => {
    const onlineCount = applications.filter((a) => a.source === "online").length;
    const agentCount = applications.filter((a) => a.source === "agent_entry").length;
    const sanctionedVol = applications
      .filter((a) => a.status === "sanctioned" || a.status === "disbursed")
      .reduce((sum, a) => sum + a.requestedAmount, 0);
    return {
      total: applications.length,
      onlineCount,
      agentCount,
      sanctionedVol,
    };
  }, [applications]);

  if (!currentUser || (currentUser.role !== "agent" && currentUser.role !== "admin")) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center sm:px-8">
        <div className="rounded-2xl border border-[#DCEBFA] bg-white p-9 shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0284C7] text-white">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#0F2942]">
            {t.nav.agentDashboard}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#47637E]">
            {t.portals.agentSub}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => loginAsRole("agent")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-6 py-3 text-sm font-bold text-white hover:bg-[#0369A1]"
            >
              <span>Access Agent Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href="/login?role=agent"
              className="rounded-xl border border-[#BAE6FD] px-6 py-3 text-sm font-semibold text-[#0369A1] hover:bg-[#F0F7FF]"
            >
              {t.nav.portalLogin}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const openInspector = (app: LoanApplication) => {
    setSelectedAppId(app.id);
    setEditStatus(app.status);
    setEditNotes(app.agentNotes);
    setSaveToast("");
  };

  const handleSaveStatus = () => {
    if (!selectedApp) return;
    updateApplicationStatus(selectedApp.id, editStatus, editNotes);
    setSaveToast("Status and agent notes updated.");
  };

  const handleCsvExport = () => {
    exportApplicationsCsv(filteredApps);
    recordAuditEvent(
      "EXPORT_CSV",
      `${filteredApps.length}_leads`,
      `Exported ${filteredApps.length} filtered customer records to CSV`
    );
  };

  return (
    <div className="bg-gradient-to-b from-[#F0F7FF] via-white to-white">
      <div className="mx-auto max-w-7xl space-y-8 px-5 py-10 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#DCEBFA] bg-white p-7 shadow-xs lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-[#F0F7FF] px-3.5 py-1 text-xs font-bold text-[#0369A1]">
              <Briefcase className="h-3.5 w-3.5 text-[#0284C7]" />
              <span>Employee / Agent Origination Desk</span>
            </div>
            <h1 className="mt-2.5 text-2xl font-bold text-[#0F2942] sm:text-3xl">
              {t.portals.agentTitle}
            </h1>
            <p className="mt-1 text-xs text-[#47637E]">
              Signed in as <strong>{currentUser.name}</strong> • {t.portals.agentSub}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTab("leads")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors ${
                activeTab === "leads"
                  ? "bg-[#0284C7] text-white"
                  : "border border-[#BAE6FD] bg-white text-[#0369A1] hover:bg-[#F0F7FF]"
              }`}
            >
              <FileText className="h-4 w-4" />
              <span>Customer Data ({applications.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("fill_up")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors ${
                activeTab === "fill_up"
                  ? "bg-[#0369A1] text-white"
                  : "border border-[#BAE6FD] bg-[#F0F7FF] text-[#0369A1] hover:bg-[#E0F2FE]"
              }`}
            >
              <UserPlus className="h-4 w-4" />
              <span>Agent Fill-Up Form</span>
            </button>
            {activeTab === "leads" && (
              <button
                type="button"
                onClick={handleCsvExport}
                className="inline-flex items-center gap-2 rounded-xl border border-[#BAE6FD] bg-white px-4 py-2.5 text-xs font-semibold text-[#0369A1] hover:bg-[#F0F7FF]"
              >
                <FileSpreadsheet className="h-4 w-4 text-[#0284C7]" />
                <span>Export CSV</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#DCEBFA] bg-white p-5 shadow-xs">
            <p className="text-xs font-medium text-[#47637E]">Total Customer Cases</p>
            <p className="mt-1.5 text-2xl font-bold text-[#0F2942]">{metrics.total}</p>
          </div>
          <div className="rounded-2xl border border-[#DCEBFA] bg-white p-5 shadow-xs">
            <p className="text-xs font-medium text-[#47637E]">Online Customer Applies</p>
            <p className="mt-1.5 text-2xl font-bold text-[#0284C7]">
              {metrics.onlineCount}
            </p>
          </div>
          <div className="rounded-2xl border border-[#DCEBFA] bg-white p-5 shadow-xs">
            <p className="text-xs font-medium text-[#47637E]">Agent Fill-Up Entries</p>
            <p className="mt-1.5 text-2xl font-bold text-[#0369A1]">
              {metrics.agentCount}
            </p>
          </div>
          <div className="rounded-2xl border border-[#DCEBFA] bg-white p-5 shadow-xs">
            <p className="text-xs font-medium text-[#47637E]">Sanctioned / Disbursed</p>
            <p className="mt-1.5 text-xl font-bold text-[#0284C7] sm:text-2xl">
              {formatINR(metrics.sanctionedVol)}
            </p>
          </div>
        </div>

        {activeTab === "fill_up" ? (
          <div className="space-y-5">
            <div className="flex items-center justify-between rounded-xl border border-[#BAE6FD] bg-[#F0F7FF] px-5 py-3.5 text-xs text-[#0369A1]">
              <span>
                <strong>Agent Assisted Entry Mode:</strong> Fill customer details,
                auto-fetch saved salary receipts, and save directly into the Agent CRM.
              </span>
              <button
                type="button"
                onClick={() => setActiveTab("leads")}
                className="font-bold underline"
              >
                Back to Leads
              </button>
            </div>
            <LoanApplicationForm mode="agent_entry" />
          </div>
        ) : (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-3.5 rounded-2xl border border-[#DCEBFA] bg-white p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-5">
              <div className="relative lg:col-span-2">
                <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#47637E]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Name, Phone, App No, PAN, City..."
                  aria-label="Search customer applications"
                  className="w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] py-2.5 pl-10 pr-3 text-sm text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
              </div>

              <select
                aria-label="Filter by loan category"
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(e.target.value as "all" | LoanCategorySlug)
                }
                className="rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-xs font-semibold text-[#0F2942]"
              >
                <option value="all">All Loan Types</option>
                <option value="personal">Personal Loan</option>
                <option value="business">Business Loan</option>
                <option value="home">Home Loan</option>
                <option value="mortgage">Mortgage Loan</option>
                <option value="car">Car Loan</option>
              </select>

              <select
                aria-label="Filter by source"
                value={sourceFilter}
                onChange={(e) =>
                  setSourceFilter(e.target.value as "all" | ApplicationSource)
                }
                className="rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-xs font-semibold text-[#0F2942]"
              >
                <option value="all">All Sources</option>
                <option value="online">Customer Online Apply</option>
                <option value="agent_entry">Agent Fill-Up Entry</option>
              </select>

              <select
                aria-label="Filter by pipeline status"
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as "all" | ApplicationStatus)
                }
                className="rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-xs font-semibold text-[#0F2942]"
              >
                <option value="all">All Statuses</option>
                <option value="submitted">Submitted</option>
                <option value="kyc_verified">KYC Verified</option>
                <option value="under_review">Under Review</option>
                <option value="sanctioned">Sanctioned</option>
                <option value="disbursed">Disbursed</option>
                <option value="rejected">Declined</option>
              </select>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#DCEBFA] bg-white shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                  <thead className="border-b border-[#DCEBFA] bg-[#F0F7FF] text-xs font-bold uppercase tracking-wider text-[#0369A1]">
                    <tr>
                      <th className="px-5 py-4">Application & Source</th>
                      <th className="px-5 py-4">Customer & KYC</th>
                      <th className="px-5 py-4">Loan & Smart EMI</th>
                      <th className="px-5 py-4">Income / Eligibility</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4 text-right">Actions & Docs</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6F1FD]">
                    {filteredApps.map((app) => {
                      const docCount = fetchCustomerVaultDocs(app.customerPhone).length;
                      return (
                        <tr
                          key={app.id}
                          className="transition-colors hover:bg-[#F8FBFF]"
                        >
                          <td className="px-5 py-4 align-top">
                            <p className="text-xs font-bold text-[#0284C7]">
                              {app.applicationNo}
                            </p>
                            <div className="mt-1.5">
                              <SourceBadge source={app.source} />
                            </div>
                          </td>
                          <td className="px-5 py-4 align-top">
                            <p className="font-bold text-[#0F2942]">
                              {app.customerName}
                            </p>
                            <p className="text-xs text-[#47637E]">
                              {app.customerPhone} • {app.city}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#47637E]">
                              PAN: {app.panMasked} • KYC {app.kycVerifiedScore}%
                            </p>
                          </td>
                          <td className="px-5 py-4 align-top">
                            <p className="font-semibold capitalize text-[#0F2942]">
                              {t.loanNames[app.loanCategory]}
                            </p>
                            <p className="text-xs font-bold text-[#0F2942]">
                              {formatINR(app.requestedAmount)}
                            </p>
                            <p className="text-[11px] text-[#47637E]">
                              EMI {formatINR(app.estimatedEmi)}/mo @ {app.interestRate}%
                            </p>
                          </td>
                          <td className="px-5 py-4 align-top">
                            <p className="text-xs text-[#33516E]">
                              Inc: {formatINR(app.monthlyIncome)}/mo
                            </p>
                            <p className="text-xs font-bold text-[#0369A1]">
                              Cap: {formatINR(app.eligibleAmount)}
                            </p>
                          </td>
                          <td className="px-5 py-4 align-top">
                            <StatusBadge status={app.status} />
                            <p className="mt-1.5 text-[11px] text-[#47637E]">
                              {app.assignedAgentName}
                            </p>
                          </td>
                          <td className="px-5 py-4 text-right align-top">
                            <button
                              type="button"
                              onClick={() => openInspector(app)}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0369A1]"
                            >
                              <FolderSync className="h-3.5 w-3.5" />
                              <span>
                                Inspect & Docs ({Math.max(app.documentIds.length, docCount)})
                              </span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredApps.length === 0 && (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-5 py-12 text-center text-sm text-[#47637E]"
                        >
                          No customer records match your filter.{" "}
                          <button
                            type="button"
                            onClick={() => setActiveTab("fill_up")}
                            className="font-bold text-[#0284C7] underline"
                          >
                            Create a new Agent Entry
                          </button>
                          .
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {selectedApp && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#0F2942]/45 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspector-title"
          onClick={() => setSelectedAppId(null)}
        >
          <div
            className="flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-white p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#DCEBFA] pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-[#0284C7]">
                    {selectedApp.applicationNo}
                  </span>
                  <SourceBadge source={selectedApp.source} />
                  <StatusBadge status={selectedApp.status} />
                </div>
                <h2 id="inspector-title" className="mt-1.5 text-2xl font-bold text-[#0F2942]">
                  {selectedApp.customerName}
                </h2>
                <p className="text-xs text-[#47637E]">
                  {selectedApp.customerPhone} • {selectedApp.customerEmail} •{" "}
                  {selectedApp.city}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAppId(null)}
                aria-label="Close customer dossier"
                className="rounded-lg border border-[#BAE6FD] p-2 text-[#0369A1] hover:bg-[#F0F7FF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-[#DCEBFA] bg-[#F4F9FF] p-5 text-xs sm:grid-cols-3">
              <div>
                <span className="text-[#47637E]">PAN / Aadhaar</span>
                <p className="mt-1 font-bold text-[#0F2942]">
                  {selectedApp.panMasked}
                </p>
                <p className="text-[11px] text-[#47637E]">
                  {selectedApp.aadhaarMasked}
                </p>
              </div>
              <div>
                <span className="text-[#47637E]">Monthly Income</span>
                <p className="mt-1 font-bold text-[#0F2942]">
                  {formatINR(selectedApp.monthlyIncome)}
                </p>
                <p className="text-[11px] text-[#47637E]">
                  Existing EMI: {formatINR(selectedApp.existingEmi)}
                </p>
              </div>
              <div>
                <span className="text-[#47637E]">Loan & Smart EMI</span>
                <p className="mt-1 font-bold text-[#0284C7]">
                  {formatINR(selectedApp.requestedAmount)}
                </p>
                <p className="text-[11px] text-[#47637E]">
                  {formatINR(selectedApp.estimatedEmi)}/mo @ {selectedApp.interestRate}%
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#0F2942]">
                    Salary Receipts & KYC Vault ({selectedAppDocs.length})
                  </h3>
                  <p className="text-xs text-[#47637E]">
                    Auto-fetched across customer phone/PAN. Every download is audit-logged.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    downloadCustomerDossier(selectedApp, selectedAppDocs);
                    recordAuditEvent(
                      "DOWNLOAD_DOSSIER",
                      selectedApp.applicationNo,
                      `Employee downloaded full customer dossier (${selectedAppDocs.length} docs)`
                    );
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0369A1]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Full Dossier</span>
                </button>
              </div>

              <div className="space-y-3">
                {selectedAppDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DCEBFA] p-4"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[#0F2942]">
                          {doc.fileName}
                        </p>
                        <p className="text-[11px] text-[#47637E]">
                          {doc.docType.replace("_", " ").toUpperCase()} •{" "}
                          {Math.max(1, Math.round(doc.fileSizeBytes / 1024))} KB
                        </p>
                        {doc.salaryMeta && (
                          <div className="mt-2 rounded-lg bg-[#E0F2FE] px-3 py-1.5 text-[11px] text-[#0369A1]">
                            <strong>{doc.salaryMeta.employerName}</strong> (
                            {doc.salaryMeta.payMonth}) • Gross{" "}
                            {formatINR(doc.salaryMeta.grossSalary)} • Net{" "}
                            <strong>{formatINR(doc.salaryMeta.netSalary)}</strong>
                          </div>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        downloadCustomerDocument(doc, selectedApp);
                        recordAuditEvent(
                          "DOWNLOAD_DOC",
                          selectedApp.applicationNo,
                          `Employee downloaded ${doc.fileName} (${doc.docType})`
                        );
                      }}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#BAE6FD] bg-white px-3.5 py-2 text-xs font-bold text-[#0369A1] hover:bg-[#F0F7FF]"
                    >
                      <Download className="h-3.5 w-3.5 text-[#0284C7]" />
                      <span>Download</span>
                    </button>
                  </div>
                ))}
                {selectedAppDocs.length === 0 && (
                  <p className="rounded-xl border border-dashed border-[#BAE6FD] p-5 text-center text-xs text-[#47637E]">
                    No documents uploaded for this customer yet.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-7 space-y-3.5 rounded-xl border border-[#DCEBFA] bg-[#F4F9FF] p-5">
              <h3 className="text-sm font-bold text-[#0F2942]">
                Update Application Status & Verification Notes
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <select
                  aria-label="Update application status"
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as ApplicationStatus)}
                  className="rounded-xl border border-[#BAE6FD] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F2942]"
                >
                  <option value="submitted">Submitted</option>
                  <option value="kyc_verified">KYC Verified</option>
                  <option value="under_review">Under Review</option>
                  <option value="sanctioned">Sanctioned</option>
                  <option value="disbursed">Disbursed</option>
                  <option value="rejected">Declined</option>
                </select>

                <button
                  type="button"
                  onClick={handleSaveStatus}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0284C7] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0369A1]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Save Update</span>
                </button>
              </div>
              <textarea
                rows={2}
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                aria-label="Agent verification notes"
                className="w-full rounded-xl border border-[#BAE6FD] bg-white px-3.5 py-2.5 text-xs text-[#0F2942]"
              />
              {saveToast && (
                <p className="text-xs font-bold text-[#0369A1]">{saveToast}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
