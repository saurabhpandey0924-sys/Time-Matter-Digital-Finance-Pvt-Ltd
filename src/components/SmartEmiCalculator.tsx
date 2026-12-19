"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Calculator,
  CheckCircle2,
  ShieldAlert,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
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
  const { t, ext } = useLanguage();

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

  const amortizationBars = useMemo(
    () =>
      result.amortization.slice(0, 8).map((row) => ({
        label: `Yr ${row.year}`,
        principal: Math.round(row.principalPaid),
        interest: Math.round(row.interestPaid),
      })),
    [result.amortization]
  );

  const principalShare =
    result.totalPayable > 0
      ? Math.round((requestedAmount / result.totalPayable) * 100)
      : 100;

  const applyHref = `/apply?loan=${category}&amount=${requestedAmount}&tenure=${tenureMonths}&income=${monthlyIncome}&existingEmi=${existingEmi}&emp=${employmentType}${
    panResult.valid ? `&pan=${panResult.formatted}` : ""
  }`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
      {/* Left Interactive Controls */}
      <div className="rounded-2xl border border-[#111827]/[0.08] bg-white p-6 shadow-[0_1px_2px_rgba(17,24,39,0.04)] sm:p-8 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#111827]/[0.08] pb-5">
          <div className="flex items-center gap-3">
            <Calculator className="h-[18px] w-[18px] shrink-0 text-[#24427A]" strokeWidth={1.5} />
            <div>
              <h3 className="text-[18px] font-semibold tracking-[-0.01em] text-[#111827]">
                {t.calcSection.cardTitle}
              </h3>
              <p className="text-[13px] text-[#64748B]">{t.calcSection.cardSub}</p>
            </div>
          </div>
          <span className="rounded-md border border-[#111827]/[0.09] bg-[#F4F5F7] px-2.5 py-1 font-mono text-[12px] font-medium text-[#111827] tabular-nums">
            {product.minRate}% – {product.maxRate}% p.a.
          </span>
        </div>

        {/* 5 Loan Categories */}
        <div className="mt-6">
          <label className="text-[13px] font-medium text-[#111827]">
            {t.calcSection.step1}
          </label>
          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {loanProducts.map((item) => {
              const selected = category === item.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => handleCategoryChange(item.slug)}
                  className={`h-9 rounded-lg border px-3 text-center text-[13px] font-medium transition-colors duration-150 ${
                    selected
                      ? "border-[#24427A] bg-[#24427A] text-white"
                      : "border-[#111827]/[0.1] bg-[#F8F9FB] text-[#374151] hover:bg-[#F7F8FA] hover:text-[#111827]"
                  }`}
                >
                  {t.loanNames[item.slug]
                    .replace(" Loan (LAP)", "")
                    .replace(" Loan", "")}
                </button>
              );
            })}
          </div>
        </div>

        {/* Numeric Sliders */}
        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="calc-income" className="text-[13px] font-medium text-[#111827]">
                {t.calcSection.monthlyIncome}
              </label>
              <span className="text-[14px] font-semibold text-[#24427A] tabular-nums">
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
              className="mt-3 w-full accent-[#24427A]"
            />
            <input
              type="number"
              min={15000}
              max={5000000}
              value={monthlyIncome}
              onChange={(e) => setMonthlyIncome(Math.max(0, Number(e.target.value)))}
              aria-label={t.calcSection.monthlyIncome}
              className="mt-2.5 h-10 w-full rounded-lg border border-[#111827]/[0.12] bg-[#F8F9FB] px-3.5 text-[14px] text-[#111827] tabular-nums focus:border-[#24427A] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="calc-existing" className="text-[13px] font-medium text-[#111827]">
                {t.calcSection.existingEmi}
              </label>
              <span className="text-[14px] font-semibold text-[#111827] tabular-nums">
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
              className="mt-3 w-full accent-[#24427A]"
            />
            <input
              type="number"
              min={0}
              max={1000000}
              value={existingEmi}
              onChange={(e) => setExistingEmi(Math.max(0, Number(e.target.value)))}
              aria-label={t.calcSection.existingEmi}
              className="mt-2.5 h-10 w-full rounded-lg border border-[#111827]/[0.12] bg-[#F8F9FB] px-3.5 text-[14px] text-[#111827] tabular-nums focus:border-[#24427A] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="calc-amount" className="text-[13px] font-medium text-[#111827]">
                {t.calcSection.loanAmountNeeded}
              </label>
              <span className="text-[14px] font-semibold text-[#24427A] tabular-nums">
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
              className="mt-3 w-full accent-[#24427A]"
            />
            <div className="mt-1.5 flex justify-between font-mono text-[11px] text-[#64748B] tabular-nums">
              <span>{formatINR(product.minAmount)}</span>
              <span>{formatINR(Math.min(product.maxAmount, 25000000))}</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="calc-tenure" className="text-[13px] font-medium text-[#111827]">
                {t.calcSection.tenureMonths}
              </label>
              <span className="text-[14px] font-semibold text-[#111827] tabular-nums">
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
              className="mt-3 w-full accent-[#24427A]"
            />
            <div className="mt-1.5 flex justify-between font-mono text-[11px] text-[#64748B] tabular-nums">
              <span>{product.minTenureMonths} mos</span>
              <span>{product.maxTenureMonths} mos</span>
            </div>
          </div>
        </div>

        {/* Employment & Instant KYC Verification */}
        <div className="mt-7 rounded-xl border border-[#111827]/[0.08] bg-[#F8F9FB] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[13px] font-medium text-[#111827]">
              {t.calcSection.step2}
            </span>
            <select
              aria-label="Employment type"
              value={employmentType}
              onChange={(e) => setEmploymentType(e.target.value as EmploymentType)}
              className="h-9 rounded-lg border border-[#111827]/[0.12] bg-white px-3 text-[13px] font-medium text-[#111827]"
            >
              <option value="salaried">{ext.form.salariedOption}</option>
              <option value="self_employed">{ext.form.selfEmployedOption}</option>
              <option value="business_owner">{ext.form.businessOwnerOption}</option>
            </select>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="calc-pan" className="block text-[13px] font-medium text-[#111827]">
                {t.calcSection.panLabel}
              </label>
              <input
                id="calc-pan"
                type="text"
                maxLength={10}
                value={panInput}
                onChange={(e) => setPanInput(e.target.value.toUpperCase())}
                placeholder="ABCDE1234F"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#111827]/[0.12] bg-white px-3.5 font-mono text-[14px] uppercase text-[#111827] focus:border-[#24427A] focus:outline-none"
              />
              {panResult.valid ? (
                <p className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium text-[#1B325E]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#24427A]" strokeWidth={1.5} />
                  <span>{ext.form.validPanPrefix} ({panResult.holderType}) • +40 KYC</span>
                </p>
              ) : (
                <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-amber-700">
                  <ShieldAlert className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>{panResult.error ?? "Enter 10-char PAN"}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="calc-aadhaar" className="block text-[13px] font-medium text-[#111827]">
                {t.calcSection.aadhaarLabel}
              </label>
              <input
                id="calc-aadhaar"
                type="text"
                inputMode="numeric"
                maxLength={14}
                value={aadhaarInput}
                onChange={(e) => setAadhaarInput(e.target.value.replace(/[^\d\s-]/g, ""))}
                placeholder="999911112226"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#111827]/[0.12] bg-white px-3.5 font-mono text-[14px] text-[#111827] focus:border-[#24427A] focus:outline-none"
              />
              {aadhaarInput.trim() ? (
                aadhaarResult.valid ? (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium text-[#1B325E]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#24427A]" strokeWidth={1.5} />
                    <span>{ext.form.uidaiVerifiedPrefix} ({aadhaarResult.masked})</span>
                  </p>
                ) : (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-rose-700">
                    <ShieldAlert className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{aadhaarResult.error}</span>
                  </p>
                )
              ) : (
                <p className="mt-1.5 text-[12px] text-[#64748B]">
                  Validates via Verhoeff checksum & auto-masks digits
                </p>
              )}
            </div>
          </div>

          <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-[13px] font-medium text-[#374151]">
            <input
              type="checkbox"
              checked={salarySlipReady}
              onChange={(e) => setSalarySlipReady(e.target.checked)}
              className="h-4 w-4 rounded border-[#111827]/20 text-[#24427A]"
            />
            <span>{t.calcSection.salaryReadyLabel}</span>
          </label>
        </div>
      </div>

      {/* Right Executive Amortization & Eligibility Ledger */}
      <div className="flex flex-col justify-between rounded-2xl border border-[#111827]/[0.08] bg-[#F8F9FB] p-6 text-[#111827] shadow-[0_1px_2px_rgba(17,24,39,0.04)] sm:p-8 lg:col-span-5">
        <div>
          <div className="flex items-center justify-between gap-2 border-b border-[#111827]/[0.08] pb-4">
            <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#111827]">
              <span className="h-2 w-2 rounded-full bg-[#24427A]" aria-hidden="true" />
              <span>{result.approvalBand}</span>
            </span>
            <span className="font-mono text-[12px] font-medium text-[#64748B] tabular-nums">
              KYC {result.kycReadinessScore}%
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-6 border-b border-[#111827]/[0.08] pb-6">
            <div>
              <p className="text-[12px] text-[#64748B]">{t.calcSection.smartEmiLabel}</p>
              <p className="mt-1.5 text-[28px] font-semibold leading-none tracking-[-0.02em] text-[#111827] tabular-nums sm:text-[32px]">
                {formatINR(result.estimatedEmi)}
              </p>
              <p className="mt-1.5 font-mono text-[12px] font-medium text-[#24427A] tabular-nums">
                @ {result.smartInterestRate}% p.a.
              </p>
            </div>
            <div>
              <p className="text-[12px] text-[#64748B]">
                {t.calcSection.maxApplicableLabel}
              </p>
              <p className="mt-1.5 text-[28px] font-semibold leading-none tracking-[-0.02em] text-[#1B325E] tabular-nums sm:text-[32px]">
                {formatINR(result.maxEligibleAmount)}
              </p>
              <p className="mt-1.5 text-[12px] text-[#64748B] tabular-nums">
                FOIR {Math.round(product.maxFoir * 100)}% ({formatINR(result.maxAllowedEmi)}/mo)
              </p>
            </div>
          </div>

          {/* Stacked Share Bar + Principal/Interest Ledger */}
          <div className="mt-6 space-y-3">
            <div className="flex h-2.5 w-full overflow-hidden rounded-sm bg-[#E2E8F0]">
              <div
                className="h-full bg-[#24427A] transition-[width] duration-300"
                style={{ width: `${principalShare}%` }}
              />
            </div>

            <div className="space-y-2 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#374151]">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#24427A]" />
                  {t.calcSection.principal} ({principalShare}%)
                </span>
                <span className="font-medium text-[#111827] tabular-nums">
                  {formatINR(requestedAmount)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#374151]">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#CBD5E1]" />
                  {t.calcSection.totalInterest} ({100 - principalShare}%)
                </span>
                <span className="font-medium text-[#111827] tabular-nums">
                  {formatINR(result.totalInterest)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#111827]/[0.08] pt-2.5">
                <span className="text-[#64748B]">{t.calcSection.totalPayable}</span>
                <span className="font-semibold text-[#111827] tabular-nums">
                  {formatINR(result.totalPayable)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#64748B]">{t.calcSection.foirLoad}</span>
                <span className="font-mono font-medium text-[#1B325E] tabular-nums">
                  {result.foirUsedPercent}%
                </span>
              </div>
            </div>
          </div>

          {/* Annual Repayment Bars (Muted Grid, One Accent) */}
          {amortizationBars.length > 0 && (
            <div className="mt-6 rounded-xl border border-[#111827]/[0.08] bg-white p-4">
              <p className="mb-2 text-[12px] font-medium text-[#64748B]">
                Annual principal vs interest schedule
              </p>
              <div className="h-36 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={amortizationBars}
                    margin={{ top: 4, right: 4, left: -24, bottom: 0 }}
                  >
                    <CartesianGrid
                      stroke="#E2E8F0"
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="label"
                      tick={{ fontSize: 11, fill: "#64748B" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 10, fill: "#64748B" }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v: number) =>
                        v >= 100000 ? `${Math.round(v / 100000)}L` : `${Math.round(v / 1000)}k`
                      }
                    />
                    <RechartsTooltip
                      formatter={(val: number) => formatINR(val)}
                      contentStyle={{
                        backgroundColor: "#ffffff",
                        borderColor: "rgba(17, 24, 39, 0.12)",
                        borderRadius: "8px",
                        fontSize: "12px",
                        color: "#111827",
                      }}
                    />
                    <Bar dataKey="principal" name={t.calcSection.principal} stackId="a" fill="#24427A" radius={[0, 0, 2, 2]} />
                    <Bar dataKey="interest" name={t.calcSection.totalInterest} stackId="a" fill="#CBD5E1" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {requestedAmount > result.maxEligibleAmount && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-[12px] leading-relaxed text-amber-900">
              Requested amount exceeds current FOIR cap of{" "}
              <strong className="font-semibold tabular-nums">
                {formatINR(result.maxEligibleAmount)}
              </strong>
              . Extend tenure or verify PAN, Aadhaar & Salary Receipt.
            </div>
          )}
        </div>

        <div className="mt-6 space-y-2.5 border-t border-[#111827]/[0.08] pt-5">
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
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#24427A] px-5 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#1B325E] active:scale-[0.98]"
            >
              <span>{t.calcSection.useInForm}</span>
              <BadgeCheck className="h-4 w-4" strokeWidth={1.5} />
            </button>
          ) : (
            <Link
              href={applyHref}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#24427A] px-5 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#1B325E] active:scale-[0.98]"
            >
              <span>{t.calcSection.applyWithDetails}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          )}
          <p className="text-center text-[12px] text-[#64748B] tabular-nums">
            Turnaround: {product.turnaroundText} • Fee: {product.processingFeeText}
          </p>
        </div>
      </div>
    </div>
  );
}
