"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { assetPath } from "@/lib/assets";
import { useLanguage } from "@/lib/i18n";
import { COMPANY_INFO } from "@/lib/seed-data";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#111827]/[0.08] bg-[#F7F8FA] text-[#374151]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-5">
            <div>
              <Link href="/" className="inline-block focus-visible:outline-none">
                <Image
                  src={assetPath("/images/logo.png")}
                  alt={COMPANY_INFO.brandName}
                  width={323}
                  height={86}
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <p className="mt-3 text-[14px] leading-relaxed text-[#64748B]">
                {t.footer.tagline}
              </p>
            </div>
            <div className="space-y-2.5 text-[13px] text-[#374151]">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center gap-2.5 font-medium text-[#111827] transition-colors duration-150 hover:text-[#24427A]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#64748B]" strokeWidth={1.5} />
                <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2.5 font-medium text-[#111827] transition-colors duration-150 hover:text-[#24427A]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#64748B]" strokeWidth={1.5} />
                <span className="break-all">{COMPANY_INFO.email}</span>
              </a>
              <p className="flex items-start gap-2.5 leading-relaxed text-[#64748B]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#64748B]" strokeWidth={1.5} />
                <span>{COMPANY_INFO.address}</span>
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-[13px] font-medium text-[#111827]">
              {t.footer.verticalsHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link
                  href="/apply?loan=personal"
                  className="text-[#374151] transition-colors duration-150 hover:text-[#24427A]"
                >
                  {t.loanNames.personal}
                </Link>
              </li>
              <li>
                <Link
                  href="/apply?loan=business"
                  className="text-[#374151] transition-colors duration-150 hover:text-[#24427A]"
                >
                  {t.loanNames.business}
                </Link>
              </li>
              <li>
                <Link
                  href="/apply?loan=home"
                  className="text-[#374151] transition-colors duration-150 hover:text-[#24427A]"
                >
                  {t.loanNames.home}
                </Link>
              </li>
              <li>
                <Link
                  href="/apply?loan=mortgage"
                  className="text-[#374151] transition-colors duration-150 hover:text-[#24427A]"
                >
                  {t.loanNames.mortgage}
                </Link>
              </li>
              <li>
                <Link
                  href="/apply?loan=car"
                  className="text-[#374151] transition-colors duration-150 hover:text-[#24427A]"
                >
                  {t.loanNames.car}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[13px] font-medium text-[#111827]">
              {t.footer.portalsHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link
                  href="/customer"
                  className="text-[#374151] transition-colors duration-150 hover:text-[#24427A]"
                >
                  {t.nav.customerPortal}
                </Link>
              </li>
              <li>
                <Link
                  href="/agent"
                  className="text-[#374151] transition-colors duration-150 hover:text-[#24427A]"
                >
                  {t.nav.agentDashboard}
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-[#374151] transition-colors duration-150 hover:text-[#24427A]"
                >
                  {t.nav.adminConsole}
                </Link>
              </li>
              <li>
                <Link
                  href="/#calculator"
                  className="text-[#374151] transition-colors duration-150 hover:text-[#24427A]"
                >
                  {t.nav.calculator}
                </Link>
              </li>
              <li>
                <Link
                  href="/join-us"
                  className="text-[#374151] transition-colors duration-150 hover:text-[#24427A]"
                >
                  {t.footer.joinUs}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[13px] font-medium text-[#111827]">
              {t.footer.legalHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-[#374151] transition-colors duration-150 hover:text-[#24427A]"
                >
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-[#374151] transition-colors duration-150 hover:text-[#24427A]"
                >
                  {t.footer.terms}
                </Link>
              </li>
              <li>
                <Link
                  href="/grievance"
                  className="text-[#374151] transition-colors duration-150 hover:text-[#24427A]"
                >
                  {t.footer.grievance}
                </Link>
              </li>
            </ul>
            <p className="mt-6 rounded-xl border border-[#111827]/[0.08] bg-white p-4 text-[12px] leading-relaxed text-[#64748B]">
              {t.footer.aadhaarNote}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#111827]/[0.08] pt-6 text-[12px] text-[#64748B] sm:flex-row sm:items-center">
          <div>
            <p>{t.footer.copyright}</p>
            <p className="mt-1 text-[11px] text-[#64748B]">
              Corporate Identity: {COMPANY_INFO.brandName} • Mumbai Credit Origination & KYC Platform • Pre-Sanction KFS & DPDP Compliant
            </p>
          </div>
          <p className="shrink-0">
            <Link href="/grievance" className="font-medium text-[#24427A] hover:underline">
              {t.footer.grievance}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
