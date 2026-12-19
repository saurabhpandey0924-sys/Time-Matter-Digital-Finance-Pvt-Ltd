"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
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
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { LoanApplicationForm } from "@/components/LoanApplicationForm";
import { PortalShell } from "@/components/PortalShell";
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
  DocumentType,
  LoanApplication,
  LoanCategorySlug,
} from "@/lib/types";

const DOC_TYPE_LABELS: Record<DocumentType, string> = {
  pan_card: "PAN Card",
  aadhaar_front: "Aadhaar Front",
  aadhaar_back: "Aadhaar Back",
  salary_receipt: "Salary Receipt",
  bank_statement: "Bank Statement",
};

export default function AgentDashboardPage() {
  const {
    currentUser,
    applications,
    documents,
    loanProducts,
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
    const totalRequested = applications.reduce((sum, a) => sum + a.requestedAmount, 0);
    return {
      total: applications.length,
      onlineCount,
      agentCount,
      sanctionedVol,
      totalRequested,
    };
  }, [applications]);

  const volumeByCategory = useMemo(() => {
    return loanProducts.map((prod) => {
      const catApps = applications.filter((a) => a.loanCategory === prod.slug);
      const volume = catApps.reduce((sum, a) => sum + a.requestedAmount, 0);
      return {
        slug: prod.slug,
        label: prod.name.replace(" Loan (LAP)", "").replace(" Loan", ""),
        volumeLakhs: Math.round((volume / 100000) * 10) / 10,
        rawVolume: volume,
        count: catApps.length,
      };
    });
  }, [applications, loanProducts]);

  const topCategorySlug = useMemo(() => {
    let bestSlug: LoanCategorySlug = "home";
    let bestVol = -1;
    for (const row of volumeByCategory) {
      if (row.rawVolume > bestVol) {
        bestVol = row.rawVolume;
        bestSlug = row.slug;
      }
    }
    return bestSlug;
  }, [volumeByCategory]);

  if (!currentUser || (currentUser.role !== "agent" && currentUser.role !== "admin")) {
    return (
      <div className="bg-[#F4F5F7] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-md rounded-2xl border border-[#111827]/[0.08] bg-white p-8 text-center shadow-[0_8px_24px_rgba(17,24,39,0.05)]">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF2F7] text-[#24427A]">
            <Lock className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <h1 className="mt-4 text-[22px] font-semibold tracking-[-0.015em] text-[#111827]">
            {t.nav.agentDashboard}
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-[#64748B]">
            {t.portals.agentSub}
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => loginAsRole("agent")}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#24427A] px-5 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#1B325E] active:scale-[0.98]"
            >
              <span>Open Agent Dashboard</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <Link
              href="/login?role=agent"
              className="inline-flex h-10 items-center justify-center rounded-lg border border-[#111827]/[0.12] bg-white px-5 text-[14px] font-medium text-[#374151] transition-colors duration-150 hover:bg-[#F7F8FA]"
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
    setSaveToast("Status and agent notes saved");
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
    <PortalShell
      roleLabel="Employee / Agent Origination Desk"
      userName={currentUser.name}
      userMeta={currentUser.email}
      pageTitle={t.portals.agentTitle}
      pageSubtitle={t.portals.agentSub}
      primaryNav={[
        {
          id: "leads",
          label: "Customer ledger",
          icon: <FileText className="h-4 w-4" strokeWidth={1.5} />,
          active: activeTab === "leads",
          onClick: () => setActiveTab("leads"),
          count: applications.length,
        },
        {
          id: "fill_up",
          label: "Agent fill-up form",
          icon: <UserPlus className="h-4 w-4" strokeWidth={1.5} />,
          active: activeTab === "fill_up",
          onClick: () => setActiveTab("fill_up"),
        },
      ]}
      headerActions={
        <>
          {activeTab === "leads" && (
            <button
              type="button"
              onClick={handleCsvExport}
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#111827]/[0.12] bg-white px-3.5 text-[13px] font-medium text-[#111827] transition-colors duration-150 hover:bg-[#F7F8FA]"
            >
              <FileSpreadsheet className="h-4 w-4 text-[#64748B]" strokeWidth={1.5} />
              <span>Export CSV</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setActiveTab(activeTab === "leads" ? "fill_up" : "leads")}
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#24427A] px-4 text-[13px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#1B325E] active:scale-[0.98]"
          >
            {activeTab === "leads" ? (
              <>
                <UserPlus className="h-4 w-4" strokeWidth={1.5} />
                <span>New agent entry</span>
              </>
            ) : (
              <>
                <FileText className="h-4 w-4" strokeWidth={1.5} />
                <span>Back to customer ledger</span>
              </>
            )}
          </button>
        </>
      }
    >
      {/* Equal-Height KPI Row (Numbers only, clean comparisons) */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-[#111827]/[0.08] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.04)]">
          <p className="text-[13px] text-[#64748B]">Total customer cases</p>
          <p className="mt-2 text-[28px] font-semibold leading-none text-[#111827] tabular-nums">
            {metrics.total}
          </p>
          <p className="mt-2 text-[12px] text-[#64748B] tabular-nums">
            {formatINR(metrics.totalRequested)} pipeline volume
          </p>
        </div>

        <div className="rounded-xl border border-[#111827]/[0.08] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.04)]">
          <p className="text-[13px] text-[#64748B]">Online customer applies</p>
          <p className="mt-2 text-[28px] font-semibold leading-none text-[#24427A] tabular-nums">
            {metrics.onlineCount}
          </p>
          <p className="mt-2 text-[12px] text-[#64748B] tabular-nums">
            {metrics.total > 0
              ? `${Math.round((metrics.onlineCount / metrics.total) * 100)}% of total cases`
              : "0% of total"}
          </p>
        </div>

        <div className="rounded-xl border border-[#111827]/[0.08] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.04)]">
          <p className="text-[13px] text-[#64748B]">Agent fill-up entries</p>
          <p className="mt-2 text-[28px] font-semibold leading-none text-[#111827] tabular-nums">
            {metrics.agentCount}
          </p>
          <p className="mt-2 text-[12px] text-[#64748B] tabular-nums">
            Walk-in & branch desk filings
          </p>
        </div>

        <div className="rounded-xl border border-[#111827]/[0.08] bg-white p-5 shadow-[0_1px_2px_rgba(17,24,39,0.04)]">
          <p className="text-[13px] text-[#64748B]">Sanctioned & disbursed</p>
          <p className="mt-2 text-[26px] font-semibold leading-none text-[#111827] tabular-nums sm:text-[28px]">
            {formatINR(metrics.sanctionedVol)}
          </p>
          <p className="mt-2 text-[12px] text-[#16A34A] tabular-nums">
            Active approved value
          </p>
        </div>
      </div>

      {activeTab === "fill_up" ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#111827]/[0.08] bg-white px-5 py-3.5 text-[13px] text-[#374151]">
            <span>
              <strong className="font-medium text-[#111827]">
                Agent assisted entry mode:
              </strong>{" "}
              enter customer KYC, fetch vault salary receipts, and publish to CRM.
            </span>
            <button
              type="button"
              onClick={() => setActiveTab("leads")}
              className="font-medium text-[#24427A] hover:underline"
            >
              Back to customer ledger
            </button>
          </div>
          <LoanApplicationForm mode="agent_entry" />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Portfolio Asymmetric Analytics Row (8-col Main Bar Chart + 4-col Ranked Mix) */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-xl border border-[#111827]/[0.08] bg-white p-6 shadow-[0_1px_2px_rgba(17,24,39,0.04)] lg:col-span-8">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-[15px] font-semibold text-[#111827]">
                    Loan pipeline volume by vertical
                  </h2>
                  <p className="text-[12px] text-[#64748B]">
                    Requested credit volume in ₹ Lakhs across active verticals
                  </p>
                </div>
                <span className="font-mono text-[12px] text-[#64748B] tabular-nums">
                  {formatINR(metrics.totalRequested)}
                </span>
              </div>
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={volumeByCategory}
                    margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
                  >
                    <CartesianGrid
                      stroke="#E2E8F0"
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="label"
                      tick={{ fontSize: 12, fill: "#64748B" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: "#64748B" }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(val: number) => `${val}L`}
                    />
                    <RechartsTooltip
                      formatter={(val: number) => `₹${val} Lakhs`}
                      contentStyle={{
                        backgroundColor: "#ffffff",
                        borderColor: "rgba(17, 24, 39, 0.12)",
                        borderRadius: "8px",
                        fontSize: "12px",
                        color: "#111827",
                      }}
                    />
                    <Bar dataKey="volumeLakhs" radius={[4, 4, 0, 0]} maxBarSize={44}>
                      {volumeByCategory.map((entry) => (
                        <Cell
                          key={entry.slug}
                          fill={
                            entry.slug === topCategorySlug ? "#24427A" : "#CBD5E1"
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-xl border border-[#111827]/[0.08] bg-white p-6 shadow-[0_1px_2px_rgba(17,24,39,0.04)] lg:col-span-4">
              <h2 className="text-[15px] font-semibold text-[#111827]">
                Vertical mix
              </h2>
              <p className="text-[12px] text-[#64748B]">
                Share of total requested portfolio
              </p>
              <div className="mt-5 space-y-3.5">
                {volumeByCategory.map((item) => {
                  const pct =
                    metrics.totalRequested > 0
                      ? Math.round((item.rawVolume / metrics.totalRequested) * 100)
                      : 0;
                  return (
                    <div key={item.slug} className="space-y-1.5">
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="font-medium text-[#111827]">
                          {item.label} ({item.count})
                        </span>
                        <span className="font-mono text-[12px] text-[#64748B] tabular-nums">
                          {pct}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EBEEF2]">
                        <div
                          className={`h-full rounded-full ${
                            item.slug === topCategorySlug
                              ? "bg-[#24427A]"
                              : "bg-[#94A3B8]"
                          }`}
                          style={{ width: `${Math.max(4, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#111827]/[0.08] bg-white p-4 shadow-[0_1px_2px_rgba(17,24,39,0.04)] sm:grid-cols-2 lg:grid-cols-5">
            <div className="relative lg:col-span-2">
              <Search
                className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#64748B]"
                strokeWidth={1.5}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search applicant, phone, ID, PAN, or city"
                aria-label="Search customer applications"
                className="h-10 w-full rounded-lg border border-[#111827]/[0.12] bg-[#F8F9FB] pl-9 pr-3 text-[13px] text-[#111827] focus:border-[#24427A] focus:bg-white focus:outline-none"
              />
            </div>

            <select
              aria-label="Filter by loan category"
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value as "all" | LoanCategorySlug)
              }
              className="h-10 rounded-lg border border-[#111827]/[0.12] bg-[#F8F9FB] px-3 text-[13px] font-medium text-[#111827]"
            >
              <option value="all">All loan types</option>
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
              className="h-10 rounded-lg border border-[#111827]/[0.12] bg-[#F8F9FB] px-3 text-[13px] font-medium text-[#111827]"
            >
              <option value="all">All sources</option>
              <option value="online">Online apply</option>
              <option value="agent_entry">Agent entry</option>
            </select>

            <select
              aria-label="Filter by pipeline status"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "all" | ApplicationStatus)
              }
              className="h-10 rounded-lg border border-[#111827]/[0.12] bg-[#F8F9FB] px-3 text-[13px] font-medium text-[#111827]"
            >
              <option value="all">All statuses</option>
              <option value="submitted">Submitted</option>
              <option value="kyc_verified">KYC Verified</option>
              <option value="under_review">Under Review</option>
              <option value="sanctioned">Sanctioned</option>
              <option value="disbursed">Disbursed</option>
              <option value="rejected">Declined</option>
            </select>
          </div>

          {/* Customer Applications Table */}
          <div className="overflow-hidden rounded-xl border border-[#111827]/[0.08] bg-white shadow-[0_1px_2px_rgba(17,24,39,0.04)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[840px] border-collapse text-left text-[13px]">
                <thead className="border-b border-[#111827]/[0.08] bg-[#F8F9FB] text-[12px] font-medium text-[#64748B]">
                  <tr>
                    <th className="px-5 py-3.5 font-medium">Application & source</th>
                    <th className="px-5 py-3.5 font-medium">Customer & KYC</th>
                    <th className="px-5 py-3.5 font-medium">Loan & Smart EMI</th>
                    <th className="px-5 py-3.5 font-medium">Income & eligibility</th>
                    <th className="px-5 py-3.5 font-medium">Status</th>
                    <th className="px-5 py-3.5 text-right font-medium">
                      Dossier & docs
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#111827]/[0.06]">
                  {filteredApps.map((app) => {
                    const docCount = fetchCustomerVaultDocs(app.customerPhone).length;
                    const isSelected = selectedAppId === app.id;
                    return (
                      <tr
                        key={app.id}
                        className={`transition-colors duration-150 ${
                          isSelected
                            ? "bg-[#EEF2F7]/60"
                            : "hover:bg-[#F8F9FB]"
                        }`}
                      >
                        <td className="px-5 py-4 align-top">
                          <p className="font-mono text-[12px] font-medium text-[#24427A]">
                            {app.applicationNo}
                          </p>
                          <div className="mt-1.5">
                            <SourceBadge source={app.source} />
                          </div>
                        </td>
                        <td className="px-5 py-4 align-top">
                          <p className="text-[14px] font-medium text-[#111827]">
                            {app.customerName}
                          </p>
                          <p className="text-[12px] text-[#64748B] tabular-nums">
                            {app.customerPhone} • {app.city}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-[#64748B]">
                            PAN {app.panMasked} • KYC {app.kycVerifiedScore}%
                          </p>
                        </td>
                        <td className="px-5 py-4 align-top tabular-nums">
                          <p className="font-medium text-[#111827]">
                            {t.loanNames[app.loanCategory]}
                          </p>
                          <p className="text-[13px] font-medium text-[#111827]">
                            {formatINR(app.requestedAmount)}
                          </p>
                          <p className="text-[12px] text-[#64748B]">
                            EMI {formatINR(app.estimatedEmi)}/mo @ {app.interestRate}%
                          </p>
                        </td>
                        <td className="px-5 py-4 align-top tabular-nums">
                          <p className="text-[12px] text-[#374151]">
                            Inc {formatINR(app.monthlyIncome)}/mo
                          </p>
                          <p className="text-[12px] font-medium text-[#24427A]">
                            Cap {formatINR(app.eligibleAmount)}
                          </p>
                        </td>
                        <td className="px-5 py-4 align-top">
                          <StatusBadge status={app.status} />
                          <p className="mt-1.5 text-[12px] text-[#64748B]">
                            {app.assignedAgentName}
                          </p>
                        </td>
                        <td className="px-5 py-4 text-right align-top">
                          <button
                            type="button"
                            onClick={() => openInspector(app)}
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#111827]/[0.12] bg-white px-3 text-[12px] font-medium text-[#111827] transition-colors duration-150 hover:border-[#24427A]/40 hover:bg-[#F7F8FA]"
                          >
                            <FolderSync className="h-3.5 w-3.5 text-[#24427A]" strokeWidth={1.5} />
                            <span className="tabular-nums">
                              Inspect ({Math.max(app.documentIds.length, docCount)})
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
                        className="px-5 py-12 text-center text-[14px] text-[#64748B]"
                      >
                        No customer records match your filters.{" "}
                        <button
                          type="button"
                          onClick={() => setActiveTab("fill_up")}
                          className="font-medium text-[#24427A] underline"
                        >
                          Create a new agent entry
                        </button>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Customer Dossier & Document Download Drawer */}
      {selectedApp && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#111827]/40 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspector-title"
          onClick={() => setSelectedAppId(null)}
        >
          <div
            className="flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[#111827]/[0.1] bg-white p-6 shadow-[0_16px_48px_rgba(17,24,39,0.16)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#111827]/[0.08] pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[13px] font-medium text-[#24427A]">
                    {selectedApp.applicationNo}
                  </span>
                  <SourceBadge source={selectedApp.source} />
                  <StatusBadge status={selectedApp.status} />
                </div>
                <h2
                  id="inspector-title"
                  className="mt-2 text-[22px] font-semibold tracking-[-0.015em] text-[#111827]"
                >
                  {selectedApp.customerName}
                </h2>
                <p className="text-[13px] text-[#64748B] tabular-nums">
                  {selectedApp.customerPhone} • {selectedApp.customerEmail} •{" "}
                  {selectedApp.city}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAppId(null)}
                aria-label="Close customer dossier"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#111827]/[0.12] text-[#374151] transition-colors duration-150 hover:bg-[#F7F8FA]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 divide-y divide-[#111827]/[0.08] rounded-xl border border-[#111827]/[0.08] bg-[#F8F9FB] text-[13px] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="p-4">
                <span className="text-[12px] text-[#64748B]">PAN / Aadhaar</span>
                <p className="mt-1 font-mono font-medium text-[#111827]">
                  {selectedApp.panMasked}
                </p>
                <p className="font-mono text-[12px] text-[#64748B]">
                  {selectedApp.aadhaarMasked}
                </p>
              </div>
              <div className="p-4 tabular-nums">
                <span className="text-[12px] text-[#64748B]">Monthly income</span>
                <p className="mt-1 font-semibold text-[#111827]">
                  {formatINR(selectedApp.monthlyIncome)}
                </p>
                <p className="text-[12px] text-[#64748B]">
                  Existing EMI: {formatINR(selectedApp.existingEmi)}
                </p>
              </div>
              <div className="p-4 tabular-nums">
                <span className="text-[12px] text-[#64748B]">Loan & Smart EMI</span>
                <p className="mt-1 font-semibold text-[#24427A]">
                  {formatINR(selectedApp.requestedAmount)}
                </p>
                <p className="text-[12px] text-[#64748B]">
                  {formatINR(selectedApp.estimatedEmi)}/mo @ {selectedApp.interestRate}%
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-[15px] font-semibold text-[#111827]">
                    Salary receipts & KYC vault ({selectedAppDocs.length})
                  </h3>
                  <p className="text-[12px] text-[#64748B]">
                    Auto-fetched across customer mobile/PAN; every download is logged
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
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#24427A] px-3.5 text-[12px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#1B325E] active:scale-[0.98]"
                >
                  <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Download full dossier</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {selectedAppDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#111827]/[0.08] bg-[#F8F9FB] p-4"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#24427A]" strokeWidth={1.5} />
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium text-[#111827]">
                          {doc.fileName}
                        </p>
                        <p className="text-[12px] text-[#64748B] tabular-nums">
                          {DOC_TYPE_LABELS[doc.docType]} •{" "}
                          {Math.max(1, Math.round(doc.fileSizeBytes / 1024))} KB
                        </p>
                        {doc.salaryMeta && (
                          <div className="mt-2 rounded-lg border border-[#111827]/[0.08] bg-white px-3 py-1.5 text-[12px] text-[#374151] tabular-nums">
                            <strong className="font-medium text-[#111827]">
                              {doc.salaryMeta.employerName}
                            </strong>{" "}
                            ({doc.salaryMeta.payMonth}) • Gross{" "}
                            {formatINR(doc.salaryMeta.grossSalary)} • Net{" "}
                            <strong className="font-semibold text-[#24427A]">
                              {formatINR(doc.salaryMeta.netSalary)}
                            </strong>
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
                      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-[#111827]/[0.12] bg-white px-3 text-[12px] font-medium text-[#111827] transition-colors duration-150 hover:bg-[#F7F8FA]"
                    >
                      <Download className="h-3.5 w-3.5 text-[#64748B]" strokeWidth={1.5} />
                      <span>Download</span>
                    </button>
                  </div>
                ))}
                {selectedAppDocs.length === 0 && (
                  <p className="rounded-xl border border-dashed border-[#111827]/[0.16] p-5 text-center text-[13px] text-[#64748B]">
                    No documents uploaded for this customer yet
                  </p>
                )}
              </div>
            </div>

            <div className="mt-7 space-y-3 rounded-xl border border-[#111827]/[0.08] bg-[#F8F9FB] p-5">
              <h3 className="text-[14px] font-semibold text-[#111827]">
                Update status & verification notes
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <select
                  aria-label="Update application status"
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as ApplicationStatus)}
                  className="h-10 rounded-lg border border-[#111827]/[0.12] bg-white px-3 text-[13px] font-medium text-[#111827]"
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
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#24427A] px-4 text-[13px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#1B325E] active:scale-[0.98]"
                >
                  <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
                  <span>Save update</span>
                </button>
              </div>
              <textarea
                rows={2}
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                aria-label="Agent verification notes"
                className="w-full rounded-lg border border-[#111827]/[0.12] bg-white px-3.5 py-2.5 text-[13px] text-[#111827] focus:border-[#24427A] focus:outline-none"
              />
              {saveToast && (
                <p className="text-[12px] font-medium text-[#24427A]">{saveToast}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
