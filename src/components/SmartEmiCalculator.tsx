"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Calculator,
  CheckCircle2,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
} from "recharts";
import {
  calculateSmartEligibility,
  formatINR,
  validateAadhaar,
  validatePan,
} from "@/lib/finance";
import { useLanguage } from "@/lib/i18n";
import { usePortalStore } from "@/lib/store";
import type { EmploymentType, LoanCategorySlug } from "@/lib/types";

interface SmartEmiCalculatorProps {
  initialCategory?: LoanCategorySlug;
  onSelectForApplication?: (params: {
    loanCategory: LoanCategorySlug;
    requestedAmount: number;
    tenureMonths: number;
    monthlyIncome: number;
    existingEmi: number;
    employmentType: EmploymentType;
    panNumber: string;
    aadhaarNumber: string;
  }) => void;
}

export function SmartEmiCalculator({
  initialCategory = "personal",
  onSelectForApplication,
}: SmartEmiCalculatorProps) {
  const { loanProducts } = usePortalStore();
  const { t } = useLanguage();

  const [category, setCategory] = useState<LoanCategorySlug>(initialCategory);
  const [employmentType, setEmploymentType] = useState<EmploymentType>("salaried");
  const [monthlyIncome, setMonthlyIncome] = useState<number>(85000);
  const [existingEmi, setExistingEmi] = useState<number>(8000);
  const [requestedAmount, setRequestedAmount] = useState<number>(800000);
  const [tenureMonths, setTenureMonths] = useState<number>(36);
  const [panInput, setPanInput] = useState<string>("ABCDE1234F");
  const [aadhaarInput, setAadhaarInput] = useState<string>("");
  const [salarySlipReady, setSalarySlipReady] = useState<boolean>(true);

  const product = useMemo(
    () => loanProducts.find((p) => p.slug === category) ?? loanProducts[0]!,
    [loanProducts, category]
  );

  const handleCategoryChange = (slug: LoanCategorySlug) => {
    setCategory(slug);
    const nextProd = loanProducts.find((p) => p.slug === slug);
    if (nextProd) {
      setTenureMonths(nextProd.defaultTenureMonths);
      setRequestedAmount((curr) =>
        Math.max(nextProd.minAmount, Math.min(nextProd.maxAmount, curr))
      );
    }
  };

  const panResult = useMemo(() => validatePan(panInput), [panInput]);
  const aadhaarResult = useMemo(
    () =>
      aadhaarInput.trim()
        ? validateAadhaar(aadhaarInput)
        : { valid: false, digits: "", masked: "", error: undefined },
    [aadhaarInput]
  );

  const result = useMemo(
    () =>
      calculateSmartEligibility(
        {
          loanCategory: category,
          employmentType,
          monthlyIncome,
          existingEmi,
          requestedAmount,
          tenureMonths,
          panValid: panResult.valid,
          aadhaarValid: aadhaarResult.valid,
          salarySlipAttached: salarySlipReady,
        },
        product
      ),
    [
      category,
      employmentType,
      monthlyIncome,
      existingEmi,
      requestedAmount,
      tenureMonths,
      panResult.valid,
      aadhaarResult.valid,
      salarySlipReady,
      product,
    ]
  );

  const chartData = [
    { name: t.calcSection.principal, value: requestedAmount, color: "#0284C7" },
    { name: t.calcSection.totalInterest, value: result.totalInterest, color: "#BAE6FD" },
  ];

  const applyHref = `/apply?loan=${category}&amount=${requestedAmount}&tenure=${tenureMonths}&income=${monthlyIncome}&existingEmi=${existingEmi}&emp=${employmentType}${
    panResult.valid ? `&pan=${panResult.formatted}` : ""
  }`;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left Interactive Controls */}
      <div className="rounded-2xl border border-[#DCEBFA] bg-white p-6 shadow-sm sm:p-9 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6F1FD] pb-6">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#F0F7FF] text-[#0284C7]">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#0F2942]">
                {t.calcSection.cardTitle}
              </h3>
              <p className="text-xs text-[#47637E]">{t.calcSection.cardSub}</p>
            </div>
          </div>
          <span className="rounded-full border border-[#BAE6FD] bg-[#F0F7FF] px-3.5 py-1.5 text-xs font-bold text-[#0369A1]">
            {product.minRate}% – {product.maxRate}% p.a.
          </span>
        </div>

        {/* 5 Loan Category Pills */}
        <div className="mt-7">
          <label className="text-xs font-bold uppercase tracking-widest text-[#0369A1]">
            {t.calcSection.step1}
          </label>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {loanProducts.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => handleCategoryChange(item.slug)}
                className={`rounded-xl border px-3 py-3 text-center text-xs font-bold transition-all ${
                  category === item.slug
                    ? "border-[#0284C7] bg-[#0284C7] text-white shadow-sm"
                    : "border-[#DCEBFA] bg-[#F8FBFF] text-[#33516E] hover:border-[#7DD3FC] hover:bg-white"
                }`}
              >
                {t.loanNames[item.slug]
                  .replace(" Loan (LAP)", "")
                  .replace(" Loan", "")}
              </button>
            ))}
          </div>
        </div>

        {/* Income, Existing EMI, Requested Amount & Tenure */}
        <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2">
          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="calc-income" className="text-xs font-bold text-[#0F2942]">
                {t.calcSection.monthlyIncome}
              </label>
              <span className="text-sm font-bold text-[#0284C7] tabular-nums">
                {formatINR(monthlyIncome)}
              </span>
            </div>
            <input
              id="calc-income"
              type="range"
              min={15000}
              max={500000}
              step={5000}
              value={monthlyIncome}
              onChange={(e) => setMonthlyIncome(Number(e.target.value))}
              className="mt-3 w-full accent-[#0284C7]"
            />
            <input
              type="number"
              min={15000}
              max={5000000}
              value={monthlyIncome}
              onChange={(e) => setMonthlyIncome(Math.max(0, Number(e.target.value)))}
              aria-label={t.calcSection.monthlyIncome}
              className="mt-3 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="calc-existing" className="text-xs font-bold text-[#0F2942]">
                {t.calcSection.existingEmi}
              </label>
              <span className="text-sm font-bold text-[#0F2942] tabular-nums">
                {formatINR(existingEmi)}
              </span>
            </div>
            <input
              id="calc-existing"
              type="range"
              min={0}
              max={200000}
              step={1000}
              value={existingEmi}
              onChange={(e) => setExistingEmi(Number(e.target.value))}
              className="mt-3 w-full accent-[#0284C7]"
            />
            <input
              type="number"
              min={0}
              max={1000000}
              value={existingEmi}
              onChange={(e) => setExistingEmi(Math.max(0, Number(e.target.value)))}
              aria-label={t.calcSection.existingEmi}
              className="mt-3 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="calc-amount" className="text-xs font-bold text-[#0F2942]">
                {t.calcSection.loanAmountNeeded}
              </label>
              <span className="text-sm font-bold text-[#0369A1] tabular-nums">
                {formatINR(requestedAmount)}
              </span>
            </div>
            <input
              id="calc-amount"
              type="range"
              min={product.minAmount}
              max={Math.min(product.maxAmount, 25000000)}
              step={25000}
              value={requestedAmount}
              onChange={(e) => setRequestedAmount(Number(e.target.value))}
              className="mt-3 w-full accent-[#0284C7]"
            />
            <div className="mt-1.5 flex justify-between text-[11px] text-[#47637E]">
              <span>{formatINR(product.minAmount)}</span>
              <span>{formatINR(Math.min(product.maxAmount, 25000000))}</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="calc-tenure" className="text-xs font-bold text-[#0F2942]">
                {t.calcSection.tenureMonths}
              </label>
              <span className="text-sm font-bold text-[#0F2942] tabular-nums">
                {tenureMonths} ({(tenureMonths / 12).toFixed(1)} yrs)
              </span>
            </div>
            <input
              id="calc-tenure"
              type="range"
              min={product.minTenureMonths}
              max={product.maxTenureMonths}
              step={6}
              value={tenureMonths}
              onChange={(e) => setTenureMonths(Number(e.target.value))}
              className="mt-3 w-full accent-[#0284C7]"
            />
            <div className="mt-1.5 flex justify-between text-[11px] text-[#47637E]">
              <span>{product.minTenureMonths} mos</span>
              <span>{product.maxTenureMonths} mos</span>
            </div>
          </div>
        </div>

        {/* Employment & KYC Instant Pre-Verification */}
        <div className="mt-8 rounded-2xl border border-[#DCEBFA] bg-[#F4F9FF] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0369A1]">
              {t.calcSection.step2}
            </span>
            <select
              aria-label="Employment type"
              value={employmentType}
              onChange={(e) => setEmploymentType(e.target.value as EmploymentType)}
              className="rounded-xl border border-[#BAE6FD] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2942]"
            >
              <option value="salaried">Salaried Employee</option>
              <option value="self_employed">Self-Employed Professional</option>
              <option value="business_owner">Business Owner</option>
            </select>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="calc-pan" className="block text-xs font-bold text-[#0F2942]">
                {t.calcSection.panLabel}
              </label>
              <input
                id="calc-pan"
                type="text"
                maxLength={10}
                value={panInput}
                onChange={(e) => setPanInput(e.target.value.toUpperCase())}
                placeholder="ABCDE1234F"
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-white px-3.5 py-2.5 text-sm uppercase text-[#0F2942] focus:border-[#0284C7] focus:outline-none"
              />
              {panResult.valid ? (
                <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#0369A1]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0284C7]" />
                  <span>Valid PAN ({panResult.holderType}) • +40% KYC</span>
                </p>
              ) : (
                <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-amber-700">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>{panResult.error ?? "Enter 10-char PAN"}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="calc-aadhaar" className="block text-xs font-bold text-[#0F2942]">
                {t.calcSection.aadhaarLabel}
              </label>
              <input
                id="calc-aadhaar"
                type="text"
                inputMode="numeric"
                maxLength={14}
                value={aadhaarInput}
                onChange={(e) => setAadhaarInput(e.target.value.replace(/[^\d\s-]/g, ""))}
                placeholder="12-digit Aadhaar (e.g. 999911112226)"
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-white px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0284C7] focus:outline-none"
              />
              {aadhaarInput.trim() ? (
                aadhaarResult.valid ? (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#0369A1]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0284C7]" />
                    <span>UIDAI Checksum Valid ({aadhaarResult.masked})</span>
                  </p>
                ) : (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-rose-700">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    <span>{aadhaarResult.error}</span>
                  </p>
                )
              ) : (
                <p className="mt-1.5 text-[11px] text-[#47637E]">
                  Validates via Verhoeff checksum & auto-masks digits
                </p>
              )}
            </div>
          </div>

          <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-[#0F2942]">
            <input
              type="checkbox"
              checked={salarySlipReady}
              onChange={(e) => setSalarySlipReady(e.target.checked)}
              className="h-4 w-4 rounded border-[#BAE6FD] text-[#0284C7]"
            />
            <span>{t.calcSection.salaryReadyLabel}</span>
          </label>
        </div>
      </div>

      {/* Right Light-Blue & White Executive Output Card */}
      <div className="flex flex-col justify-between rounded-2xl border border-[#BAE6FD] bg-gradient-to-b from-[#F0F7FF] via-white to-[#E6F2FF] p-7 text-[#0F2942] shadow-md sm:p-9 lg:col-span-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-white px-3.5 py-1 text-xs font-bold text-[#0369A1] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#0284C7]" />
              <span>{result.approvalBand}</span>
            </span>
            <span className="text-xs font-bold text-[#0369A1]">
              KYC Score: {result.kycReadinessScore}%
            </span>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-6 border-b border-[#BAE6FD] pb-6">
            <div>
              <p className="text-xs font-semibold text-[#47637E]">
                {t.calcSection.smartEmiLabel}
              </p>
              <p className="mt-1.5 text-2xl font-bold text-[#0F2942] tabular-nums sm:text-3xl">
                {formatINR(result.estimatedEmi)}
              </p>
              <p className="mt-1 text-xs font-bold text-[#0284C7]">
                @ {result.smartInterestRate}% p.a.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#47637E]">
                {t.calcSection.maxApplicableLabel}
              </p>
              <p className="mt-1.5 text-2xl font-bold text-[#0369A1] tabular-nums sm:text-3xl">
                {formatINR(result.maxEligibleAmount)}
              </p>
              <p className="mt-1 text-xs text-[#47637E]">
                FOIR Cap: {Math.round(product.maxFoir * 100)}% ({formatINR(result.maxAllowedEmi)}/mo)
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 items-center gap-5 sm:grid-cols-2">
            <div className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={40}
                    outerRadius={58}
                    paddingAngle={3}
                    stroke="none"
                  >
                    {chartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    formatter={(val: number) => formatINR(val)}
                    contentStyle={{
                      backgroundColor: "#ffffff",
                      borderColor: "#BAE6FD",
                      borderRadius: "10px",
                      fontSize: "12px",
                      color: "#0F2942",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#33516E]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0284C7]" />
                  {t.calcSection.principal}
                </span>
                <span className="font-bold text-[#0F2942] tabular-nums">
                  {formatINR(requestedAmount)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#33516E]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#BAE6FD]" />
                  {t.calcSection.totalInterest}
                </span>
                <span className="font-bold text-[#0F2942] tabular-nums">
                  {formatINR(result.totalInterest)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#BAE6FD] pt-2.5">
                <span className="text-[#47637E]">{t.calcSection.totalPayable}</span>
                <span className="font-bold text-[#0F2942] tabular-nums">
                  {formatINR(result.totalPayable)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#47637E]">{t.calcSection.foirLoad}</span>
                <span className="font-bold text-[#0369A1]">
                  {result.foirUsedPercent}%
                </span>
              </div>
            </div>
          </div>

          {requestedAmount > result.maxEligibleAmount && (
            <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900">
              Requested amount exceeds current FOIR cap of{" "}
              <strong>{formatINR(result.maxEligibleAmount)}</strong>. Increase
              tenure or verify PAN, Aadhaar & Salary Receipt.
            </div>
          )}
        </div>

        <div className="mt-7 space-y-3 border-t border-[#BAE6FD] pt-6">
          {onSelectForApplication ? (
            <button
              type="button"
              onClick={() =>
                onSelectForApplication({
                  loanCategory: category,
                  requestedAmount,
                  tenureMonths,
                  monthlyIncome,
                  existingEmi,
                  employmentType,
                  panNumber: panResult.formatted,
                  aadhaarNumber: aadhaarResult.digits,
                })
              }
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0369A1]"
            >
              <span>{t.calcSection.useInForm}</span>
              <BadgeCheck className="h-4 w-4" />
            </button>
          ) : (
            <Link
              href={applyHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0369A1]"
            >
              <span>{t.calcSection.applyWithDetails}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
          <p className="text-center text-[11px] font-medium text-[#47637E]">
            Turnaround: {product.turnaroundText} • Fee: {product.processingFeeText}
          </p>
        </div>
      </div>
    </div>
  );
}
