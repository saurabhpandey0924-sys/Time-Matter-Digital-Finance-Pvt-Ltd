"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  FileText,
  FolderSync,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { formatINR } from "@/lib/finance";
import { useLanguage } from "@/lib/i18n";
import { usePortalStore } from "@/lib/store";
import type {
  CustomerDocument,
  DocumentType,
  SalaryExtractionMeta,
} from "@/lib/types";

export interface PendingUploadDoc {
  tempId: string;
  docType: DocumentType;
  fileName: string;
  mimeType: string;
  fileSizeBytes: number;
  dataUrl?: string;
  salaryMeta?: SalaryExtractionMeta;
}

interface DocumentUploadWidgetProps {
  customerPhone: string;
  customerPan: string;
  monthlyIncomeHint: number;
  pendingDocs: PendingUploadDoc[];
  reusedVaultDocs: CustomerDocument[];
  onAddPendingDoc: (doc: PendingUploadDoc) => void;
  onRemovePendingDoc: (tempId: string) => void;
  onSetReusedVaultDocs: (docs: CustomerDocument[]) => void;
}

function parseSalaryFromUpload(
  fileName: string,
  monthlyIncomeHint: number
): SalaryExtractionMeta {
  const cleanName = fileName.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ");
  const monthMatch = cleanName.match(
    /(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s*\d{2,4}/i
  );
  const net = Math.max(15000, Math.round(monthlyIncomeHint || 65000));
  const gross = Math.round(net * 1.15);
  return {
    employerName: "Extracted Employer Record",
    payMonth: monthMatch ? monthMatch[0] : "Latest Pay Cycle",
    grossSalary: gross,
    deductions: gross - net,
    netSalary: net,
  };
}

export function DocumentUploadWidget({
  customerPhone,
  customerPan,
  monthlyIncomeHint,
  pendingDocs,
  reusedVaultDocs,
  onAddPendingDoc,
  onRemovePendingDoc,
  onSetReusedVaultDocs,
}: DocumentUploadWidgetProps) {
  const { fetchCustomerVaultDocs } = usePortalStore();
  const { ext } = useLanguage();
  const [selectedDocType, setSelectedDocType] =
    useState<DocumentType>("salary_receipt");
  const [vaultMessage, setVaultMessage] = useState<string>("");

  const handleAutoFetchVault = () => {
    const query = customerPhone.trim() || customerPan.trim();
    if (!query) {
      setVaultMessage(ext.vault.enterQueryFirst);
      return;
    }
    const matches = fetchCustomerVaultDocs(query);
    if (matches.length === 0) {
      setVaultMessage(ext.vault.noneFound);
      onSetReusedVaultDocs([]);
      return;
    }
    onSetReusedVaultDocs(matches);
    setVaultMessage(
      `${ext.vault.fetchedPrefix} ${matches.length} ${ext.vault.fetchedSuffix}`
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl =
        file.size <= 1_400_000 && typeof reader.result === "string"
          ? reader.result
          : undefined;

      const salaryMeta =
        selectedDocType === "salary_receipt"
          ? parseSalaryFromUpload(file.name, monthlyIncomeHint)
          : undefined;

      onAddPendingDoc({
        tempId: `tmp-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        docType: selectedDocType,
        fileName: file.name,
        mimeType: file.type || "application/pdf",
        fileSizeBytes: file.size,
        dataUrl,
        salaryMeta,
      });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  return (
    <div className="space-y-4 rounded-xl border border-[#111827]/[0.08] bg-[#F8F9FB] p-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h4 className="text-[14px] font-medium text-[#111827]">
            {ext.vault.title}
          </h4>
          <p className="mt-0.5 text-[12px] text-[#64748B]">
            {ext.vault.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAutoFetchVault}
          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-[#111827]/[0.12] bg-white px-3.5 text-[12px] font-medium text-[#111827] transition-colors duration-150 hover:bg-[#F7F8FA]"
        >
          <FolderSync className="h-4 w-4 text-[#24427A]" strokeWidth={1.5} />
          <span>{ext.vault.autoFetchBtn}</span>
        </button>
      </div>

      {vaultMessage && (
        <p className="rounded-lg border border-[#111827]/[0.08] bg-white px-3.5 py-2.5 text-[12px] text-[#374151]">
          {vaultMessage}
        </p>
      )}

      {reusedVaultDocs.length > 0 && (
        <div className="space-y-2.5 rounded-lg border border-[#24427A]/20 bg-[#EEF2F7]/60 p-4">
          <p className="text-[12px] font-medium text-[#1B325E]">
            {ext.vault.autoFetchedHeading} ({reusedVaultDocs.length})
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {reusedVaultDocs.map((doc) => (
              <div
                key={doc.id}
                className="flex items-start justify-between gap-2 rounded-lg border border-[#111827]/[0.08] bg-white p-3 text-[12px]"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-[#111827]">{doc.fileName}</p>
                  <p className="text-[11px] text-[#64748B] tabular-nums">
                    {ext.docTypes[doc.docType]}
                    {doc.salaryMeta
                      ? ` • ${formatINR(doc.salaryMeta.netSalary)} (${doc.salaryMeta.payMonth})`
                      : ""}
                  </p>
                </div>
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#24427A]" strokeWidth={1.5} />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <select
          aria-label="Select document type"
          value={selectedDocType}
          onChange={(e) => setSelectedDocType(e.target.value as DocumentType)}
          className="h-10 rounded-lg border border-[#111827]/[0.12] bg-white px-3 text-[13px] font-medium text-[#111827]"
        >
          {(Object.keys(ext.docTypes) as DocumentType[]).map((val) => (
            <option key={val} value={val}>
              {ext.docTypes[val]}
            </option>
          ))}
        </select>

        <label className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-[#111827]/20 bg-white px-4 text-[13px] font-medium text-[#1B325E] transition-colors duration-150 hover:border-[#24427A] hover:bg-[#F7F8FA] sm:col-span-2">
          <UploadCloud className="h-4 w-4 text-[#24427A]" strokeWidth={1.5} />
          <span>{ext.vault.chooseFile}</span>
          <input
            type="file"
            accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/*"
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
      </div>

      {pendingDocs.length > 0 && (
        <div className="space-y-2">
          <p className="text-[12px] font-medium text-[#111827]">
            {ext.vault.readyToSubmit} ({pendingDocs.length})
          </p>
          {pendingDocs.map((doc) => (
            <div
              key={doc.tempId}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#111827]/[0.08] bg-white px-3.5 py-2.5 text-[12px]"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <FileText className="h-4 w-4 shrink-0 text-[#24427A]" strokeWidth={1.5} />
                <div className="min-w-0">
                  <p className="truncate font-medium text-[#111827]">{doc.fileName}</p>
                  <p className="text-[11px] text-[#64748B] tabular-nums">
                    {ext.docTypes[doc.docType]} •{" "}
                    {Math.max(1, Math.round(doc.fileSizeBytes / 1024))} KB
                    {doc.salaryMeta
                      ? ` • ${ext.vault.netSalary}: ${formatINR(doc.salaryMeta.netSalary)}`
                      : ""}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onRemovePendingDoc(doc.tempId)}
                aria-label={`Remove ${doc.fileName}`}
                className="rounded-md p-1.5 text-[#64748B] transition-colors duration-150 hover:bg-rose-50 hover:text-rose-700"
              >
                <Trash2 className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
