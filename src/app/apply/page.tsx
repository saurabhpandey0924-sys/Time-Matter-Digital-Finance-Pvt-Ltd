"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { LoanApplicationForm } from "@/components/LoanApplicationForm";
import { useLanguage } from "@/lib/i18n";
import type { EmploymentType, LoanCategorySlug } from "@/lib/types";

const VALID_LOANS: LoanCategorySlug[] = [
  "personal",
  "business",
  "home",
  "mortgage",
  "car",
];

function ApplyContent() {
  const searchParams = useSearchParams();
  const rawLoan = searchParams.get("loan") as LoanCategorySlug | null;
  const loanCategory =
    rawLoan && VALID_LOANS.includes(rawLoan) ? rawLoan : "personal";
  const amount = Number(searchParams.get("amount")) || undefined;
  const tenure = Number(searchParams.get("tenure")) || undefined;
  const income = Number(searchParams.get("income")) || undefined;
  const existingEmi = Number(searchParams.get("existingEmi"));
  const emp = (searchParams.get("emp") as EmploymentType | null) || undefined;
  const pan = searchParams.get("pan") || undefined;

  return (
    <LoanApplicationForm
      mode="online"
      initialValues={{
        loanCategory,
        requestedAmount: amount,
        tenureMonths: tenure,
        monthlyIncome: income,
        existingEmi: Number.isFinite(existingEmi) ? existingEmi : undefined,
        employmentType: emp,
        panNumber: pan,
      }}
    />
  );
}

export default function ApplyPage() {
  const { t } = useLanguage();

  return (
    <div className="bg-gradient-to-b from-[#F0F7FF] via-white to-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="mb-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white px-4 py-1.5 text-xs font-bold text-[#0369A1] shadow-xs">
            <ShieldCheck className="h-4 w-4 text-[#0284C7]" />
            <span>{t.applyPage.badge}</span>
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
            {t.applyPage.title}
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-[#47637E]">
            {t.applyPage.subtitle}
          </p>
        </div>

        <Suspense
          fallback={
            <div className="h-96 animate-pulse rounded-2xl border border-[#DCEBFA] bg-white" />
          }
        >
          <ApplyContent />
        </Suspense>
      </div>
    </div>
  );
}
