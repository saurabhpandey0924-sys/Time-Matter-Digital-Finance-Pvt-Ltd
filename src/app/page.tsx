"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building2,
  Car,
  CheckCircle2,
  Clock,
  FileCheck2,
  Home as HomeIcon,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Users,
  Wallet,
} from "lucide-react";
import { SmartEmiCalculator } from "@/components/SmartEmiCalculator";
import { SocialFeedSection } from "@/components/SocialFeedSection";
import { assetPath } from "@/lib/assets";
import { formatINR } from "@/lib/finance";
import { useLanguage } from "@/lib/i18n";
import { COMPANY_INFO } from "@/lib/seed-data";
import { usePortalStore } from "@/lib/store";
import type { LoanCategorySlug } from "@/lib/types";

const LOAN_ICONS: Record<LoanCategorySlug, React.ReactNode> = {
  personal: <Wallet className="h-4 w-4" strokeWidth={1.5} />,
  business: <Briefcase className="h-4 w-4" strokeWidth={1.5} />,
  home: <HomeIcon className="h-4 w-4" strokeWidth={1.5} />,
  mortgage: <Landmark className="h-4 w-4" strokeWidth={1.5} />,
  car: <Car className="h-4 w-4" strokeWidth={1.5} />,
};

const LOAN_IMAGES: Record<LoanCategorySlug, string> = {
  personal: "/images/loan-personal.jpg",
  business: "/images/loan-business.jpg",
  home: "/images/loan-home.jpg",
  mortgage: "/images/loan-mortgage.jpg",
  car: "/images/loan-car.jpg",
};

export default function HomePage() {
  const { loanProducts } = usePortalStore();
  const { t } = useLanguage();
  const [activeHeroLoan, setActiveHeroLoan] = useState<LoanCategorySlug>("personal");
  const [selectedDetailSlug, setSelectedDetailSlug] = useState<LoanCategorySlug | null>(
    null
  );

  const heroProduct =
    loanProducts.find((p) => p.slug === activeHeroLoan) ?? loanProducts[0]!;
  const detailProduct = selectedDetailSlug
    ? loanProducts.find((p) => p.slug === selectedDetailSlug) ?? null
    : null;

  return (
    <div className="w-full overflow-x-hidden bg-white">
      {/* HERO SECTION */}
      <section className="border-b border-[#0F2942]/[0.08] bg-[#F5F8FC]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
          {/* Left Narrative */}
          <div className="space-y-6 lg:col-span-6">
            <p className="text-[13px] font-medium text-[#0284C7]">
              {t.hero.trustPill}
            </p>

            <h1 className="text-[36px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0F2942] sm:text-[52px]">
              {t.hero.headlineStart}{" "}
              <span className="text-[#0284C7]">{t.hero.headlineAccent}</span>
            </h1>

            <p className="max-w-[34rem] text-[16px] leading-[1.65] text-[#334E68] sm:text-[18px]">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Link
                href={`/apply?loan=${heroProduct.slug}`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0284C7] px-5 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#0369A1] active:scale-[0.98]"
              >
                <span>
                  {t.hero.applyFor}{" "}
                  {t.loanNames[heroProduct.slug].replace(" (LAP)", "")}
                </span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="#calculator"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-[#0F2942]/[0.12] bg-white px-5 text-[14px] font-medium text-[#0F2942] transition-colors duration-150 hover:bg-[#EEF3F8]"
              >
                {t.hero.checkEligibility}
              </Link>
            </div>

            <div className="border-t border-[#0F2942]/[0.08] pt-5">
              <Link
                href="/login?role=agent"
                className="inline-flex items-center gap-2 text-[13px] font-medium text-[#5C738A] transition-colors duration-150 hover:text-[#0284C7]"
              >
                <span>{t.hero.agentDesk}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          {/* Right Product Showcase Card */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#0F2942]/[0.09] bg-white shadow-[0_8px_24px_rgba(15,41,66,0.06)]">
              {/* Segmented Vertical Selector */}
              <div
                className="grid grid-cols-5 gap-1 border-b border-[#0F2942]/[0.08] bg-[#FAFBFD] p-1.5"
                role="tablist"
                aria-label={t.hero.exploreLabel}
              >
                {loanProducts.map((item) => {
                  const selected = activeHeroLoan === item.slug;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveHeroLoan(item.slug)}
                      className={`flex h-9 items-center justify-center gap-1.5 rounded-lg px-2 text-[12px] font-medium transition-colors duration-150 sm:text-[13px] ${
                        selected
                          ? "border border-[#0F2942]/[0.08] bg-white text-[#0F2942] shadow-[0_1px_2px_rgba(15,41,66,0.05)]"
                          : "text-[#5C738A] hover:text-[#0F2942]"
                      }`}
                    >
                      <span
                        className={`hidden sm:inline-flex ${
                          selected ? "text-[#0284C7]" : "text-[#5C738A]"
                        }`}
                      >
                        {LOAN_ICONS[item.slug]}
                      </span>
                      <span className="truncate">
                        {t.loanNames[item.slug]
                          .replace(" Loan (LAP)", "")
                          .replace(" Loan", "")}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Real Photography Seamless Header */}
              <div className="relative h-60 w-full bg-[#EEF3F8] sm:h-68">
                <Image
                  src={assetPath("/images/hero-finance.jpg")}
                  alt="Time Matter Digital Finance Advisor with Borrowers"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/75 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 px-6 pb-4 pt-6 sm:px-7">
                  <p className="text-[12px] font-medium text-[#0284C7]">
                    {heroProduct.shortTag}
                  </p>
                  <h2 className="mt-0.5 text-[22px] font-semibold tracking-[-0.01em] text-[#0F2942]">
                    {t.loanNames[heroProduct.slug]}
                  </h2>
                </div>
              </div>

              <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                <p className="text-[14px] leading-relaxed text-[#334E68]">
                  {heroProduct.tagline}
                </p>

                {/* Crisp 4-Column Ledger */}
                <div className="mt-5 grid grid-cols-2 divide-y divide-[#0F2942]/[0.08] rounded-xl border border-[#0F2942]/[0.08] bg-[#FAFBFD] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                  <div className="p-3.5">
                    <p className="text-[12px] text-[#5C738A]">{t.hero.interestRate}</p>
                    <p className="mt-1 text-[14px] font-semibold text-[#0F2942] tabular-nums">
                      {heroProduct.minRate}% – {heroProduct.maxRate}%
                    </p>
                  </div>
                  <div className="p-3.5">
                    <p className="text-[12px] text-[#5C738A]">{t.hero.loanRange}</p>
                    <p className="mt-1 text-[14px] font-semibold text-[#0284C7] tabular-nums">
                      {formatINR(heroProduct.maxAmount)}
                    </p>
                  </div>
                  <div className="p-3.5">
                    <p className="text-[12px] text-[#5C738A]">{t.hero.maxFoir}</p>
                    <p className="mt-1 text-[14px] font-semibold text-[#0F2942] tabular-nums">
                      Up to {Math.round(heroProduct.maxFoir * 100)}%
                    </p>
                  </div>
                  <div className="p-3.5">
                    <p className="text-[12px] text-[#5C738A]">{t.hero.turnaround}</p>
                    <p className="mt-1 text-[14px] font-semibold text-[#0F2942]">
                      {heroProduct.turnaroundText}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#0F2942]/[0.08] pt-5">
                  <span className="text-[12px] text-[#5C738A] tabular-nums">
                    Fee: {heroProduct.processingFeeText}
                  </span>
                  <Link
                    href={`/apply?loan=${heroProduct.slug}`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2942] px-4 text-[13px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#1A3B5C] active:scale-[0.98]"
                  >
                    <span>{t.hero.startDigitalApp}</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST PILLARS STRIP */}
      <section className="border-b border-[#0F2942]/[0.08] bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[#0F2942]/[0.08] px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x">
          <div className="flex items-start gap-3.5 py-7 lg:pr-6">
            <FileCheck2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#0284C7]" strokeWidth={1.5} />
            <div>
              <p className="text-[14px] font-medium text-[#0F2942]">
                {t.trustBar.kycTitle}
              </p>
              <p className="mt-0.5 text-[13px] text-[#5C738A]">{t.trustBar.kycSub}</p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 py-7 lg:px-6">
            <Clock className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#0284C7]" strokeWidth={1.5} />
            <div>
              <p className="text-[14px] font-medium text-[#0F2942]">
                {t.trustBar.speedTitle}
              </p>
              <p className="mt-0.5 text-[13px] text-[#5C738A]">{t.trustBar.speedSub}</p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 py-7 lg:px-6">
            <Users className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#0284C7]" strokeWidth={1.5} />
            <div>
              <p className="text-[14px] font-medium text-[#0F2942]">
                {t.trustBar.agentTitle}
              </p>
              <p className="mt-0.5 text-[13px] text-[#5C738A]">{t.trustBar.agentSub}</p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 py-7 lg:pl-6">
            <BadgeCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#0284C7]" strokeWidth={1.5} />
            <div>
              <p className="text-[14px] font-medium text-[#0F2942]">
                {t.trustBar.salaryTitle}
              </p>
              <p className="mt-0.5 text-[13px] text-[#5C738A]">{t.trustBar.salarySub}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FIVE LOAN VERTICALS — BALANCED 2 + 3 EDITORIAL GRID (ZERO ORPHAN SLOT) */}
      <section id="loans" className="bg-[#FAFBFD] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[#0284C7]">
                {t.loansSection.eyebrow}
              </p>
              <h2 className="mt-2 text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#0F2942] sm:text-[36px]">
                {t.loansSection.title}
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-[#334E68]">
                {t.loansSection.subtitle}
              </p>
            </div>
            <Link
              href="/apply"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0284C7] transition-colors duration-150 hover:text-[#0369A1]"
            >
              <span>{t.loansSection.compareCta}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {loanProducts.map((product, index) => {
              const spanClass =
                index < 2 ? "lg:col-span-6" : "lg:col-span-4";
              return (
                <article
                  key={product.slug}
                  className={`${spanClass} flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0F2942]/[0.08] bg-white shadow-[0_1px_2px_rgba(15,41,66,0.04)] transition-[border-color,box-shadow] duration-150 hover:border-[#0284C7]/35 hover:shadow-[0_8px_24px_rgba(15,41,66,0.06)]`}
                >
                  <div>
                    <div className="relative h-52 w-full overflow-hidden bg-[#EEF3F8]">
                      <Image
                        src={assetPath(LOAN_IMAGES[product.slug])}
                        alt={t.loanNames[product.slug]}
                        fill
                        sizes={
                          index < 2
                            ? "(max-width: 1024px) 100vw, 50vw"
                            : "(max-width: 1024px) 100vw, 33vw"
                        }
                        className="object-cover"
                      />
                      <div
                        className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/90 to-transparent"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[12px] font-medium text-[#0284C7]">
                            {product.shortTag}
                          </p>
                          <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.01em] text-[#0F2942]">
                            {t.loanNames[product.slug]}
                          </h3>
                        </div>
                        <span className="shrink-0 rounded-md border border-[#0F2942]/[0.09] bg-[#F6F8FA] px-2.5 py-1 font-mono text-[12px] font-medium text-[#0F2942] tabular-nums">
                          {product.minRate}% – {product.maxRate}%
                        </span>
                      </div>

                      <p className="mt-3 text-[14px] leading-relaxed text-[#334E68]">
                        {product.tagline}
                      </p>

                      <div className="mt-5 grid grid-cols-2 divide-x divide-[#0F2942]/[0.08] rounded-xl border border-[#0F2942]/[0.08] bg-[#FAFBFD] text-[13px]">
                        <div className="px-3.5 py-3">
                          <span className="block text-[12px] text-[#5C738A]">
                            {t.loansSection.ticketSize}
                          </span>
                          <span className="mt-0.5 block font-medium text-[#0F2942] tabular-nums">
                            {formatINR(product.maxAmount)}
                          </span>
                        </div>
                        <div className="px-3.5 py-3">
                          <span className="block text-[12px] text-[#5C738A]">
                            {t.loansSection.maxTenure}
                          </span>
                          <span className="mt-0.5 block font-medium text-[#0F2942] tabular-nums">
                            {product.maxTenureMonths} {t.loansSection.months}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 border-t border-[#0F2942]/[0.08] px-6 py-4">
                    <Link
                      href={`/apply?loan=${product.slug}`}
                      className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0284C7] px-4 text-[13px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#0369A1] active:scale-[0.98]"
                    >
                      <span>{t.loansSection.applyNow}</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setSelectedDetailSlug(product.slug)}
                      className="inline-flex h-10 items-center justify-center rounded-lg border border-[#0F2942]/[0.12] bg-white px-4 text-[13px] font-medium text-[#0F2942] transition-colors duration-150 hover:bg-[#F5F8FC]"
                    >
                      {t.loansSection.details}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SMART EMI & KYC ELIGIBILITY WORKBENCH */}
      <section
        id="calculator"
        className="border-t border-[#0F2942]/[0.08] bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-[13px] font-medium text-[#0284C7]">
              {t.calcSection.eyebrow}
            </p>
            <h2 className="mt-2 text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#0F2942] sm:text-[36px]">
              {t.calcSection.title}
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#334E68]">
              {t.calcSection.subtitle}
            </p>
          </div>
          <SmartEmiCalculator />
        </div>
      </section>

      {/* ABOUT & ADVISORY WORKFLOW */}
      <section
        id="about"
        className="border-t border-[#0F2942]/[0.08] bg-[#F5F8FC] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] space-y-12 px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-[13px] font-medium text-[#0284C7]">
                {t.aboutSection.eyebrow}
              </p>
              <h2 className="text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#0F2942] sm:text-[36px]">
                {t.aboutSection.title}
              </h2>
              <p className="text-[16px] leading-relaxed text-[#334E68]">
                {t.aboutSection.body}
              </p>
              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <div className="rounded-xl border border-[#0F2942]/[0.08] bg-white p-5">
                  <p className="text-[15px] font-semibold text-[#0F2942]">
                    {t.aboutSection.customerCardTitle}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#5C738A]">
                    {t.aboutSection.customerCardBody}
                  </p>
                </div>
                <div className="rounded-xl border border-[#0F2942]/[0.08] bg-white p-5">
                  <p className="text-[15px] font-semibold text-[#0F2942]">
                    {t.aboutSection.agentCardTitle}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#5C738A]">
                    {t.aboutSection.agentCardBody}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#0F2942]/[0.08] bg-white p-2 shadow-[0_8px_24px_rgba(15,41,66,0.05)]">
                <div className="relative h-72 w-full overflow-hidden rounded-xl sm:h-88">
                  <Image
                    src={assetPath("/images/about-office.jpg")}
                    alt="Time Matter Digital Finance Mumbai Corporate Office"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#0F2942]/[0.08] rounded-2xl border border-[#0F2942]/[0.08] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="p-6">
              <span className="font-mono text-[12px] font-medium text-[#0284C7] tabular-nums">
                Step 01
              </span>
              <h3 className="mt-2 text-[17px] font-semibold text-[#0F2942]">
                {t.aboutSection.step1Title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#5C738A]">
                {t.aboutSection.step1Body}
              </p>
            </div>
            <div className="p-6">
              <span className="font-mono text-[12px] font-medium text-[#0284C7] tabular-nums">
                Step 02
              </span>
              <h3 className="mt-2 text-[17px] font-semibold text-[#0F2942]">
                {t.aboutSection.step2Title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#5C738A]">
                {t.aboutSection.step2Body}
              </p>
            </div>
            <div className="p-6">
              <span className="font-mono text-[12px] font-medium text-[#0284C7] tabular-nums">
                Step 03
              </span>
              <h3 className="mt-2 text-[17px] font-semibold text-[#0F2942]">
                {t.aboutSection.step3Title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#5C738A]">
                {t.aboutSection.step3Body}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE INSTAGRAM & FACEBOOK AUTO-SYNC FEED */}
      <SocialFeedSection />

      {/* CONTACT & CAREERS */}
      <section
        id="contact"
        className="border-t border-[#0F2942]/[0.08] bg-[#F5F8FC] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[#0F2942]/[0.08] bg-white p-6 sm:p-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <p className="text-[13px] font-medium text-[#0284C7]">
                {t.contactSection.eyebrow}
              </p>
              <h2 className="text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#0F2942]">
                {t.contactSection.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#334E68]">
                {t.contactSection.subtitle}
              </p>

              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="flex items-center gap-3 rounded-xl border border-[#0F2942]/[0.08] bg-[#FAFBFD] p-4 transition-colors duration-150 hover:border-[#0284C7]/40"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#0284C7]" strokeWidth={1.5} />
                  <div>
                    <p className="text-[12px] text-[#5C738A]">
                      {t.contactSection.helpline}
                    </p>
                    <p className="text-[14px] font-medium text-[#0F2942] tabular-nums">
                      {COMPANY_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-3 rounded-xl border border-[#0F2942]/[0.08] bg-[#FAFBFD] p-4 transition-colors duration-150 hover:border-[#0284C7]/40"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#0284C7]" strokeWidth={1.5} />
                  <div className="min-w-0">
                    <p className="text-[12px] text-[#5C738A]">
                      {t.contactSection.email}
                    </p>
                    <p className="truncate text-[14px] font-medium text-[#0284C7]">
                      {COMPANY_INFO.email}
                    </p>
                  </div>
                </a>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-[#0F2942]/[0.08] bg-[#FAFBFD] p-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" strokeWidth={1.5} />
                <div>
                  <p className="text-[12px] text-[#5C738A]">
                    {t.contactSection.office}
                  </p>
                  <p className="mt-0.5 text-[14px] text-[#0F2942]">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#0F2942]/[0.08] bg-[#F5F8FC] p-6 text-[#0F2942] sm:p-7 lg:col-span-5">
              <div>
                <p className="inline-flex items-center gap-2 text-[12px] font-medium text-[#0284C7]">
                  <Building2 className="h-4 w-4" strokeWidth={1.5} />
                  <span>{t.contactSection.careersBadge}</span>
                </p>
                <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.015em] text-[#0F2942]">
                  {t.contactSection.careersTitle}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#334E68]">
                  {t.contactSection.careersBody}
                </p>
              </div>
              <div className="mt-7 flex flex-col gap-3">
                <Link
                  href="/join-us"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0284C7] px-5 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#0369A1] active:scale-[0.98]"
                >
                  <span>{t.contactSection.joinBtn}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
                <Link
                  href="/apply"
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-[#0F2942]/[0.12] bg-white px-5 text-[13px] font-medium text-[#0F2942] transition-colors duration-150 hover:bg-[#EEF3F8]"
                >
                  {t.contactSection.applyCustomerBtn}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOAN DETAILS MODAL */}
      {detailProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2942]/40 p-5 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="loan-detail-title"
          onClick={() => setSelectedDetailSlug(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#0F2942]/[0.1] bg-white p-6 shadow-[0_16px_40px_rgba(15,41,66,0.14)] sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#0F2942]/[0.08] pb-4">
              <div>
                <p className="text-[12px] font-medium text-[#0284C7]">
                  {detailProduct.shortTag}
                </p>
                <h3
                  id="loan-detail-title"
                  className="mt-1 text-[22px] font-semibold tracking-[-0.015em] text-[#0F2942]"
                >
                  {t.loanNames[detailProduct.slug]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDetailSlug(null)}
                className="inline-flex h-8 items-center rounded-lg border border-[#0F2942]/[0.12] px-3 text-[12px] font-medium text-[#334E68] transition-colors duration-150 hover:bg-[#F5F8FC] hover:text-[#0F2942]"
              >
                {t.loansSection.close}
              </button>
            </div>

            <p className="mt-4 text-[14px] leading-relaxed text-[#334E68]">
              {detailProduct.tagline}
            </p>

            <div className="mt-5 grid grid-cols-2 divide-x divide-[#0F2942]/[0.08] rounded-xl border border-[#0F2942]/[0.08] bg-[#FAFBFD] text-[13px]">
              <div className="p-3.5">
                <span className="text-[12px] text-[#5C738A]">
                  {t.loansSection.rateBand}
                </span>
                <p className="mt-0.5 font-medium text-[#0F2942] tabular-nums">
                  {detailProduct.minRate}% – {detailProduct.maxRate}% p.a.
                </p>
              </div>
              <div className="p-3.5">
                <span className="text-[12px] text-[#5C738A]">
                  {t.loansSection.processingFee}
                </span>
                <p className="mt-0.5 font-medium text-[#0F2942]">
                  {detailProduct.processingFeeText}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-[13px] font-medium text-[#0F2942]">
                {t.loansSection.requiredDocs}
              </h4>
              <ul className="mt-3 space-y-2 text-[14px] text-[#334E68]">
                {detailProduct.requiredDocs.map((doc) => (
                  <li key={doc} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0284C7]" strokeWidth={1.5} />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/apply?loan=${detailProduct.slug}`}
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0284C7] px-5 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#0369A1] active:scale-[0.98]"
              >
                <span>{t.loansSection.applyNow}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <button
                type="button"
                onClick={() => setSelectedDetailSlug(null)}
                className="inline-flex h-10 items-center justify-center rounded-lg border border-[#0F2942]/[0.12] px-5 text-[14px] font-medium text-[#334E68] transition-colors duration-150 hover:bg-[#F5F8FC]"
              >
                {t.loansSection.cancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
