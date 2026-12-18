"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { COMPANY_INFO } from "@/lib/seed-data";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#BAE6FD] bg-gradient-to-b from-[#F0F7FF] to-[#E0F2FE] text-[#33516E]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-5">
            <div>
              <p className="text-lg font-bold tracking-tight text-[#0F2942]">
                {COMPANY_INFO.brandName}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#47637E]">
                {t.footer.tagline}
              </p>
            </div>
            <div className="space-y-2.5 text-xs text-[#33516E]">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center gap-2.5 font-semibold text-[#0369A1] transition-colors hover:text-[#0284C7]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2.5 font-semibold text-[#0369A1] transition-colors hover:text-[#0284C7]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                <span className="break-all">{COMPANY_INFO.email}</span>
              </a>
              <p className="flex items-start gap-2.5 leading-relaxed text-[#47637E]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                <span>{COMPANY_INFO.address}</span>
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
              {t.footer.verticalsHeading}
            </h3>
            <ul className="mt-5 space-y-3 text-sm font-medium">
              <li>
                <Link href="/apply?loan=personal" className="hover:text-[#0284C7]">
                  {t.loanNames.personal}
                </Link>
              </li>
              <li>
                <Link href="/apply?loan=business" className="hover:text-[#0284C7]">
                  {t.loanNames.business}
                </Link>
              </li>
              <li>
                <Link href="/apply?loan=home" className="hover:text-[#0284C7]">
                  {t.loanNames.home}
                </Link>
              </li>
              <li>
                <Link href="/apply?loan=mortgage" className="hover:text-[#0284C7]">
                  {t.loanNames.mortgage}
                </Link>
              </li>
              <li>
                <Link href="/apply?loan=car" className="hover:text-[#0284C7]">
                  {t.loanNames.car}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
              {t.footer.portalsHeading}
            </h3>
            <ul className="mt-5 space-y-3 text-sm font-medium">
              <li>
                <Link href="/customer" className="hover:text-[#0284C7]">
                  {t.nav.customerPortal}
                </Link>
              </li>
              <li>
                <Link href="/agent" className="hover:text-[#0284C7]">
                  {t.nav.agentDashboard}
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#0284C7]">
                  {t.nav.adminConsole}
                </Link>
              </li>
              <li>
                <Link href="/#calculator" className="hover:text-[#0284C7]">
                  {t.nav.calculator}
                </Link>
              </li>
              <li>
                <Link href="/join-us" className="hover:text-[#0284C7]">
                  {t.footer.joinUs}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
              {t.footer.legalHeading}
            </h3>
            <ul className="mt-5 space-y-3 text-sm font-medium">
              <li>
                <Link href="/privacy-policy" className="hover:text-[#0284C7]">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#0284C7]">
                  {t.footer.terms}
                </Link>
              </li>
              <li>
                <Link href="/grievance" className="hover:text-[#0284C7]">
                  {t.footer.grievance}
                </Link>
              </li>
            </ul>
            <p className="mt-6 rounded-xl border border-[#BAE6FD] bg-white/80 p-4 text-xs leading-relaxed text-[#47637E]">
              {t.footer.aadhaarNote}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#BAE6FD] pt-7 text-xs text-[#47637E] sm:flex-row sm:items-center">
          <p>{t.footer.copyright}</p>
          <p>Digital Credit Origination & KYC Platform</p>
        </div>
      </div>
    </footer>
  );
}
