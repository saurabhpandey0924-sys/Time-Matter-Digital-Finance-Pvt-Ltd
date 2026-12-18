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
  ShieldCheck,
  UserCheck,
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
  personal: <Wallet className="h-5 w-5" />,
  business: <Briefcase className="h-5 w-5" />,
  home: <HomeIcon className="h-5 w-5" />,
  mortgage: <Landmark className="h-5 w-5" />,
  car: <Car className="h-5 w-5" />,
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
      {/* HERO SECTION — Airy Light Blue & Crisp White Industry Fintech Showcase */}
      <section className="relative overflow-hidden border-b border-[#DCEBFA] bg-gradient-to-br from-[#EAF4FF] via-[#F7FBFF] to-white">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#BAE6FD]/40 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-14 lg:px-10">
          {/* Hero Left */}
          <div className="space-y-8 lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#BAE6FD] bg-white px-4 py-1.5 text-xs font-bold text-[#0369A1] shadow-xs">
              <ShieldCheck className="h-4 w-4 text-[#0284C7]" />
              <span>{t.hero.trustPill}</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[#0F2942] sm:text-5xl sm:leading-[1.15]">
              {t.hero.headlineStart}{" "}
              <span className="text-[#0284C7]">{t.hero.headlineAccent}</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#47637E] sm:text-lg">
              {t.hero.subtitle}
            </p>

            {/* Loan Category Switcher */}
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0369A1]">
                {t.hero.exploreLabel}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {loanProducts.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => setActiveHeroLoan(item.slug)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                      activeHeroLoan === item.slug
                        ? "bg-[#0284C7] text-white shadow-sm shadow-[#0284C7]/25"
                        : "border border-[#BAE6FD] bg-white text-[#0F2942] hover:bg-[#F0F7FF]"
                    }`}
                  >
                    {LOAN_ICONS[item.slug]}
                    <span>{t.loanNames[item.slug].replace(" (LAP)", "")}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href={`/apply?loan=${heroProduct.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-[#0284C7]/20 transition-all hover:bg-[#0369A1]"
              >
                <span>
                  {t.hero.applyFor} {t.loanNames[heroProduct.slug].replace(" (LAP)", "")}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#calculator"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#BAE6FD] bg-white px-6 py-3.5 text-sm font-bold text-[#0369A1] transition-colors hover:bg-[#F0F7FF]"
              >
                <span>{t.hero.checkEligibility}</span>
              </Link>
              <Link
                href="/login?role=agent"
                className="inline-flex items-center justify-center gap-2 px-3 py-3 text-sm font-bold text-[#0F2942] transition-colors hover:text-[#0284C7]"
              >
                <UserCheck className="h-4 w-4 text-[#0284C7]" />
                <span>{t.hero.agentDesk}</span>
              </Link>
            </div>
          </div>

          {/* Hero Right Studio Photo + Live Product Card */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#BAE6FD] bg-white shadow-xl shadow-[#0284C7]/10">
              <div className="relative h-64 w-full sm:h-72">
                <Image
                  src={assetPath("/images/hero-finance.jpg")}
                  alt="Time Matter Digital Finance Financial Advisor & Borrowers"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/75 via-[#0F2942]/15 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4 text-white">
                  <div>
                    <span className="inline-block rounded-full bg-[#0284C7]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      {heroProduct.shortTag}
                    </span>
                    <h2 className="mt-1.5 text-xl font-bold sm:text-2xl">
                      {t.loanNames[heroProduct.slug]}
                    </h2>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/95 text-[#0284C7] shadow-sm">
                    {LOAN_ICONS[heroProduct.slug]}
                  </div>
                </div>
              </div>

              <div className="space-y-5 p-6 sm:p-7">
                <p className="text-sm leading-relaxed text-[#47637E]">
                  {heroProduct.tagline}
                </p>

                <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                  <div className="rounded-xl border border-[#DCEBFA] bg-[#F4F9FF] p-3">
                    <p className="text-[11px] font-medium text-[#47637E]">
                      {t.hero.interestRate}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#0F2942] tabular-nums">
                      {heroProduct.minRate}% – {heroProduct.maxRate}%
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#DCEBFA] bg-[#F4F9FF] p-3">
                    <p className="text-[11px] font-medium text-[#47637E]">
                      {t.hero.loanRange}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#0284C7] tabular-nums">
                      {formatINR(heroProduct.maxAmount)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#DCEBFA] bg-[#F4F9FF] p-3">
                    <p className="text-[11px] font-medium text-[#47637E]">
                      {t.hero.maxFoir}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#0F2942]">
                      Up to {Math.round(heroProduct.maxFoir * 100)}%
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#DCEBFA] bg-[#F4F9FF] p-3">
                    <p className="text-[11px] font-medium text-[#47637E]">
                      {t.hero.turnaround}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#0F2942]">
                      {heroProduct.turnaroundText}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/apply?loan=${heroProduct.slug}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0369A1]"
                >
                  <span>{t.hero.startDigitalApp}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST PILLARS BAR */}
      <section className="border-b border-[#DCEBFA] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-10">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#F0F7FF] text-[#0284C7]">
              <FileCheck2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#0F2942]">{t.trustBar.kycTitle}</p>
              <p className="text-xs text-[#47637E]">{t.trustBar.kycSub}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#F0F7FF] text-[#0284C7]">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#0F2942]">{t.trustBar.speedTitle}</p>
              <p className="text-xs text-[#47637E]">{t.trustBar.speedSub}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#F0F7FF] text-[#0284C7]">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#0F2942]">{t.trustBar.agentTitle}</p>
              <p className="text-xs text-[#47637E]">{t.trustBar.agentSub}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#F0F7FF] text-[#0284C7]">
              <BadgeCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#0F2942]">{t.trustBar.salaryTitle}</p>
              <p className="text-xs text-[#47637E]">{t.trustBar.salarySub}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5 LOAN VERTICALS WITH BESPOKE PHOTOGRAPHY */}
      <section id="loans" className="bg-[#F8FBFF] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
                {t.loansSection.eyebrow}
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
                {t.loansSection.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#47637E]">
                {t.loansSection.subtitle}
              </p>
            </div>
            <Link
              href="/apply"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0284C7] hover:text-[#0369A1]"
            >
              <span>{t.loansSection.compareCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {loanProducts.map((product) => (
              <div
                key={product.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCEBFA] bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#7DD3FC] hover:shadow-md"
              >
                <div>
                  {/* Bespoke Loan Photo */}
                  <div className="relative h-48 w-full overflow-hidden bg-[#E0F2FE]">
                    <Image
                      src={assetPath(LOAN_IMAGES[product.slug])}
                      alt={t.loanNames[product.slug]}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/30 to-transparent" />
                    <span className="absolute right-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#0369A1] shadow-sm backdrop-blur-sm">
                      {product.minRate}% – {product.maxRate}%
                    </span>
                    <div className="absolute bottom-3.5 left-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#0284C7] shadow-sm backdrop-blur-sm">
                      {LOAN_ICONS[product.slug]}
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <h3 className="text-xl font-bold text-[#0F2942]">
                      {t.loanNames[product.slug]}
                    </h3>
                    <p className="mt-1 text-xs font-bold text-[#0284C7]">
                      {product.shortTag}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#47637E]">
                      {product.tagline}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl border border-[#DCEBFA] bg-[#F4F9FF] p-4 text-xs">
                      <div>
                        <span className="text-[#47637E]">{t.loansSection.ticketSize}</span>
                        <p className="mt-1 font-bold text-[#0F2942]">
                          {formatINR(product.maxAmount)}
                        </p>
                      </div>
                      <div>
                        <span className="text-[#47637E]">{t.loansSection.maxTenure}</span>
                        <p className="mt-1 font-bold text-[#0F2942]">
                          {product.maxTenureMonths} {t.loansSection.months}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 border-t border-[#E6F1FD] px-6 py-5 sm:px-7">
                  <Link
                    href={`/apply?loan=${product.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-[#0369A1]"
                  >
                    <span>{t.loansSection.applyNow}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedDetailSlug(product.slug)}
                    className="rounded-xl border border-[#BAE6FD] px-4 py-3 text-xs font-bold text-[#0369A1] transition-colors hover:bg-[#F0F7FF]"
                  >
                    {t.loansSection.details}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SMART EMI & KYC ELIGIBILITY CALCULATOR */}
      <section id="calculator" className="border-t border-[#DCEBFA] bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-12 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
              {t.calcSection.eyebrow}
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
              {t.calcSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#47637E]">
              {t.calcSection.subtitle}
            </p>
          </div>
          <SmartEmiCalculator />
        </div>
      </section>

      {/* ABOUT SECTION WITH REAL CORPORATE OFFICE PHOTO */}
      <section id="about" className="border-t border-[#DCEBFA] bg-[#F4F9FF] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-14 px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
                {t.aboutSection.eyebrow}
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
                {t.aboutSection.title}
              </h2>
              <p className="text-base leading-relaxed text-[#47637E]">
                {t.aboutSection.body}
              </p>
              <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#DCEBFA] bg-white p-6 shadow-xs">
                  <p className="text-base font-bold text-[#0F2942]">
                    {t.aboutSection.customerCardTitle}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#47637E]">
                    {t.aboutSection.customerCardBody}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#DCEBFA] bg-white p-6 shadow-xs">
                  <p className="text-base font-bold text-[#0F2942]">
                    {t.aboutSection.agentCardTitle}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#47637E]">
                    {t.aboutSection.agentCardBody}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#BAE6FD] bg-white p-2.5 shadow-lg shadow-[#0284C7]/10">
                <div className="relative h-72 w-full overflow-hidden rounded-2xl sm:h-88">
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

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#DCEBFA] bg-white p-6 shadow-xs">
              <span className="text-xs font-bold tracking-widest text-[#0284C7]">
                STEP 01
              </span>
              <h3 className="mt-2.5 text-lg font-bold text-[#0F2942]">
                {t.aboutSection.step1Title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#47637E]">
                {t.aboutSection.step1Body}
              </p>
            </div>
            <div className="rounded-2xl border border-[#DCEBFA] bg-white p-6 shadow-xs">
              <span className="text-xs font-bold tracking-widest text-[#0284C7]">
                STEP 02
              </span>
              <h3 className="mt-2.5 text-lg font-bold text-[#0F2942]">
                {t.aboutSection.step2Title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#47637E]">
                {t.aboutSection.step2Body}
              </p>
            </div>
            <div className="rounded-2xl border border-[#DCEBFA] bg-white p-6 shadow-xs">
              <span className="text-xs font-bold tracking-widest text-[#0284C7]">
                STEP 03
              </span>
              <h3 className="mt-2.5 text-lg font-bold text-[#0F2942]">
                {t.aboutSection.step3Title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#47637E]">
                {t.aboutSection.step3Body}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE INSTAGRAM & FACEBOOK AUTO-SYNC FEED */}
      <SocialFeedSection />

      {/* CONTACT & CAREERS SECTION */}
      <section id="contact" className="border-t border-[#DCEBFA] bg-[#F4F9FF] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 rounded-3xl border border-[#BAE6FD] bg-white p-7 shadow-sm sm:p-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
                {t.contactSection.eyebrow}
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-[#0F2942]">
                {t.contactSection.title}
              </h2>
              <p className="text-base leading-relaxed text-[#47637E]">
                {t.contactSection.subtitle}
              </p>

              <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2">
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#DCEBFA] bg-[#F8FBFF] p-4 transition-colors hover:border-[#0284C7]"
                >
                  <Phone className="h-5 w-5 shrink-0 text-[#0284C7]" />
                  <div>
                    <p className="text-xs font-medium text-[#47637E]">
                      {t.contactSection.helpline}
                    </p>
                    <p className="text-sm font-bold text-[#0F2942]">
                      {COMPANY_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#DCEBFA] bg-[#F8FBFF] p-4 transition-colors hover:border-[#0284C7]"
                >
                  <Mail className="h-5 w-5 shrink-0 text-[#0284C7]" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#47637E]">
                      {t.contactSection.email}
                    </p>
                    <p className="truncate text-sm font-bold text-[#0284C7] underline underline-offset-2">
                      {COMPANY_INFO.email}
                    </p>
                  </div>
                </a>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#DCEBFA] bg-[#F8FBFF] p-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#47637E]">
                    {t.contactSection.office}
                  </p>
                  <p className="mt-1 text-sm text-[#0F2942]">{COMPANY_INFO.address}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#BAE6FD] bg-gradient-to-br from-[#E0F2FE] via-[#F0F7FF] to-white p-7 text-[#0F2942] sm:p-8 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white px-3.5 py-1 text-xs font-bold text-[#0369A1]">
                  <Building2 className="h-3.5 w-3.5 text-[#0284C7]" />
                  <span>{t.contactSection.careersBadge}</span>
                </div>
                <h3 className="mt-5 text-2xl font-bold text-[#0F2942]">
                  {t.contactSection.careersTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#47637E]">
                  {t.contactSection.careersBody}
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3.5">
                <Link
                  href="/join-us"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0369A1]"
                >
                  <span>{t.contactSection.joinBtn}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/apply"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#BAE6FD] bg-white px-5 py-3 text-sm font-bold text-[#0369A1] transition-colors hover:bg-[#F0F7FF]"
                >
                  <span>{t.contactSection.applyCustomerBtn}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOAN DETAILS MODAL */}
      {detailProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2942]/45 p-5 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="loan-detail-title"
          onClick={() => setSelectedDetailSlug(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#BAE6FD] bg-white p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#DCEBFA] pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
                  {detailProduct.shortTag}
                </p>
                <h3 id="loan-detail-title" className="mt-1 text-2xl font-bold text-[#0F2942]">
                  {t.loanNames[detailProduct.slug]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDetailSlug(null)}
                className="rounded-lg border border-[#BAE6FD] px-3.5 py-1.5 text-xs font-bold text-[#0369A1] hover:bg-[#F0F7FF]"
              >
                {t.loansSection.close}
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#47637E]">
              {detailProduct.tagline}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-4 text-xs">
              <div className="rounded-xl border border-[#DCEBFA] bg-[#F4F9FF] p-3.5">
                <span className="text-[#47637E]">{t.loansSection.rateBand}</span>
                <p className="mt-1 font-bold text-[#0F2942]">
                  {detailProduct.minRate}% – {detailProduct.maxRate}% p.a.
                </p>
              </div>
              <div className="rounded-xl border border-[#DCEBFA] bg-[#F4F9FF] p-3.5">
                <span className="text-[#47637E]">{t.loansSection.processingFee}</span>
                <p className="mt-1 font-bold text-[#0F2942]">
                  {detailProduct.processingFeeText}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#47637E]">
                {t.loansSection.requiredDocs}
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#0F2942]">
                {detailProduct.requiredDocs.map((doc) => (
                  <li key={doc} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#0284C7]" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/apply?loan=${detailProduct.slug}`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-5 py-3 text-sm font-bold text-white hover:bg-[#0369A1]"
              >
                <span>{t.loansSection.applyNow}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => setSelectedDetailSlug(null)}
                className="rounded-xl border border-[#BAE6FD] px-5 py-3 text-sm font-bold text-[#0369A1] hover:bg-[#F0F7FF]"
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
