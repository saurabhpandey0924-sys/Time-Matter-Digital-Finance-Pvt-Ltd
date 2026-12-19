"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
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
    <div className="min-h-[calc(100vh-64px)] bg-[#F5F8FC]">
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="mb-8 max-w-3xl">
          <p className="text-[13px] font-medium text-[#0284C7]">
            {t.applyPage.badge}
          </p>
          <h1 className="mt-2 text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#0F2942] sm:text-[36px]">
            {t.applyPage.title}
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-[#334E68]">
            {t.applyPage.subtitle}
          </p>
        </div>

        <Suspense
          fallback={
            <div className="h-96 rounded-2xl border border-[#0F2942]/[0.08] bg-white" />
          }
        >
          <ApplyContent />
        </Suspense>
      </div>
    </div>
  );
}
