"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Globe,
  LogOut,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  SUPPORTED_LANGUAGES,
  useLanguage,
  type SupportedLang,
} from "@/lib/i18n";
import { COMPANY_INFO } from "@/lib/seed-data";
import { usePortalStore } from "@/lib/store";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, logout } = usePortalStore();
  const { lang, setLang, t } = useLanguage();

  const publicNavLinks = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.loans, href: "/#loans" },
    { label: t.nav.calculator, href: "/#calculator" },
    { label: t.nav.about, href: "/#about" },
    { label: t.nav.social, href: "/#social" },
    { label: t.nav.contact, href: "/#contact" },
  ];

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const portalHref =
    currentUser?.role === "admin"
      ? "/admin"
      : currentUser?.role === "agent"
      ? "/agent"
      : "/customer";

  const portalLabel =
    currentUser?.role === "admin"
      ? t.nav.adminConsole
      : currentUser?.role === "agent"
      ? t.nav.agentDashboard
      : t.nav.customerPortal;

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#0F2942]/[0.08] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 text-[#0F2942] focus-visible:outline-none"
        >
          {/* Flat architectural timepiece mark in single solid brand ink */}
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0284C7] text-white">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="12"
                r="8.5"
                stroke="#FFFFFF"
                strokeWidth="1.6"
              />
              <path
                d="M12 7.5V12l3.5 2"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="truncate">
            <span className="block truncate text-[16px] font-semibold leading-tight tracking-[-0.01em] text-[#0F2942]">
              {COMPANY_INFO.shortName}
            </span>
            <span className="hidden text-[12px] font-normal leading-tight text-[#5C738A] sm:block">
              Digital Finance Pvt. Ltd.
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
          {publicNavLinks.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : false;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-[14px] font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-[#0284C7]"
                    : "text-[#334E68] hover:text-[#0F2942]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="font-regional relative flex h-9 items-center rounded-lg border border-[#0F2942]/[0.1] bg-[#F6F8FA] px-3">
            <Globe
              className="mr-2 h-4 w-4 shrink-0 text-[#5C738A]"
              strokeWidth={1.5}
            />
            <select
              aria-label={t.nav.language}
              value={lang}
              onChange={(e) => setLang(e.target.value as SupportedLang)}
              className="font-regional cursor-pointer bg-transparent pr-1 text-[13px] font-medium text-[#0F2942] focus:outline-none"
            >
              {SUPPORTED_LANGUAGES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.nativeLabel}
                </option>
              ))}
            </select>
          </div>

          {currentUser ? (
            <>
              <Link
                href={portalHref}
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#0F2942]/[0.1] bg-white px-3.5 text-[13px] font-medium text-[#0F2942] transition-colors duration-150 hover:bg-[#F5F8FC]"
              >
                <ShieldCheck
                  className="h-4 w-4 text-[#0284C7]"
                  strokeWidth={1.5}
                />
                <span>{portalLabel}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-medium text-[#5C738A] transition-colors duration-150 hover:bg-[#F6F8FA] hover:text-[#0F2942]"
              >
                <LogOut className="h-4 w-4" strokeWidth={1.5} />
                <span>{t.nav.signOut}</span>
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="inline-flex h-9 items-center px-3 text-[14px] font-medium text-[#334E68] transition-colors duration-150 hover:text-[#0F2942]"
            >
              {t.nav.portalLogin}
            </Link>
          )}

          <Link
            href="/apply"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0284C7] px-4 text-[13px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#0369A1] active:scale-[0.98]"
          >
            <span>{t.nav.applyOnline}</span>
            <ArrowUpRight className="h-4 w-4 text-white/85" strokeWidth={1.5} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#0F2942]/[0.1] bg-white text-[#0F2942] transition-colors duration-150 hover:bg-[#F5F8FC] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#0F2942]/[0.08] bg-white px-5 py-5 shadow-[0_12px_32px_rgba(15,41,66,0.08)] lg:hidden">
          <div className="font-regional mb-4 flex items-center justify-between rounded-lg border border-[#0F2942]/[0.09] bg-[#F6F8FA] px-3.5 py-2.5">
            <span className="flex items-center gap-2 text-[13px] font-medium text-[#0F2942]">
              <Globe className="h-4 w-4 text-[#5C738A]" strokeWidth={1.5} />
              <span>{t.nav.language}</span>
            </span>
            <select
              aria-label={t.nav.language}
              value={lang}
              onChange={(e) => setLang(e.target.value as SupportedLang)}
              className="font-regional rounded-md border border-[#0F2942]/[0.1] bg-white px-2.5 py-1 text-[13px] font-medium text-[#0F2942]"
            >
              {SUPPORTED_LANGUAGES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.nativeLabel}
                </option>
              ))}
            </select>
          </div>

          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {publicNavLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-10 items-center rounded-lg px-3 text-[14px] font-medium text-[#334E68] transition-colors duration-150 hover:bg-[#F5F8FC] hover:text-[#0F2942]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-2.5 border-t border-[#0F2942]/[0.08] pt-4">
            {currentUser ? (
              <>
                <Link
                  href={portalHref}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#0F2942]/[0.1] bg-[#F5F8FC] px-4 text-[14px] font-medium text-[#0F2942]"
                >
                  <ShieldCheck className="h-4 w-4 text-[#0284C7]" strokeWidth={1.5} />
                  <span>{portalLabel}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-rose-200 bg-rose-50/70 px-4 text-[14px] font-medium text-rose-700"
                >
                  <LogOut className="h-4 w-4" strokeWidth={1.5} />
                  <span>
                    {t.nav.signOut} ({currentUser.role})
                  </span>
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-[#0F2942]/[0.12] bg-white px-4 text-[14px] font-medium text-[#0F2942]"
              >
                {t.nav.portalLogin}
              </Link>
            )}
            <Link
              href="/apply"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#0284C7] px-4 text-[14px] font-medium text-white"
            >
              <span>{t.nav.applyOnline}</span>
              <ArrowUpRight className="h-4 w-4 text-white/85" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
