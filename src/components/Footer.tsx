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
    <footer className="border-t border-[#0F2942]/[0.08] bg-[#F5F8FC] text-[#334E68]">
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
              <p className="mt-3 text-[14px] leading-relaxed text-[#5C738A]">
                {t.footer.tagline}
              </p>
            </div>
            <div className="space-y-2.5 text-[13px] text-[#334E68]">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center gap-2.5 font-medium text-[#0F2942] transition-colors duration-150 hover:text-[#0284C7]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#5C738A]" strokeWidth={1.5} />
                <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2.5 font-medium text-[#0F2942] transition-colors duration-150 hover:text-[#0284C7]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#5C738A]" strokeWidth={1.5} />
                <span className="break-all">{COMPANY_INFO.email}</span>
              </a>
              <p className="flex items-start gap-2.5 leading-relaxed text-[#5C738A]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5C738A]" strokeWidth={1.5} />
                <span>{COMPANY_INFO.address}</span>
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-[13px] font-medium text-[#0F2942]">
              {t.footer.verticalsHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link
                  href="/apply?loan=personal"
                  className="text-[#334E68] transition-colors duration-150 hover:text-[#0284C7]"
                >
                  {t.loanNames.personal}
                </Link>
              </li>
              <li>
                <Link
                  href="/apply?loan=business"
                  className="text-[#334E68] transition-colors duration-150 hover:text-[#0284C7]"
                >
                  {t.loanNames.business}
                </Link>
              </li>
              <li>
                <Link
                  href="/apply?loan=home"
                  className="text-[#334E68] transition-colors duration-150 hover:text-[#0284C7]"
                >
                  {t.loanNames.home}
                </Link>
              </li>
              <li>
                <Link
                  href="/apply?loan=mortgage"
                  className="text-[#334E68] transition-colors duration-150 hover:text-[#0284C7]"
                >
                  {t.loanNames.mortgage}
                </Link>
              </li>
              <li>
                <Link
                  href="/apply?loan=car"
                  className="text-[#334E68] transition-colors duration-150 hover:text-[#0284C7]"
                >
                  {t.loanNames.car}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[13px] font-medium text-[#0F2942]">
              {t.footer.portalsHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link
                  href="/customer"
                  className="text-[#334E68] transition-colors duration-150 hover:text-[#0284C7]"
                >
                  {t.nav.customerPortal}
                </Link>
              </li>
              <li>
                <Link
                  href="/agent"
                  className="text-[#334E68] transition-colors duration-150 hover:text-[#0284C7]"
                >
                  {t.nav.agentDashboard}
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-[#334E68] transition-colors duration-150 hover:text-[#0284C7]"
                >
                  {t.nav.adminConsole}
                </Link>
              </li>
              <li>
                <Link
                  href="/#calculator"
                  className="text-[#334E68] transition-colors duration-150 hover:text-[#0284C7]"
                >
                  {t.nav.calculator}
                </Link>
              </li>
              <li>
                <Link
                  href="/join-us"
                  className="text-[#334E68] transition-colors duration-150 hover:text-[#0284C7]"
                >
                  {t.footer.joinUs}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[13px] font-medium text-[#0F2942]">
              {t.footer.legalHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-[#334E68] transition-colors duration-150 hover:text-[#0284C7]"
                >
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-[#334E68] transition-colors duration-150 hover:text-[#0284C7]"
                >
                  {t.footer.terms}
                </Link>
              </li>
              <li>
                <Link
                  href="/grievance"
                  className="text-[#334E68] transition-colors duration-150 hover:text-[#0284C7]"
                >
                  {t.footer.grievance}
                </Link>
              </li>
            </ul>
            <p className="mt-6 rounded-xl border border-[#0F2942]/[0.08] bg-white p-4 text-[12px] leading-relaxed text-[#5C738A]">
              {t.footer.aadhaarNote}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#0F2942]/[0.08] pt-6 text-[12px] text-[#5C738A] sm:flex-row sm:items-center">
          <p>{t.footer.copyright}</p>
          <p>Digital Credit Origination & KYC Platform</p>
        </div>
      </div>
    </footer>
  );
}
