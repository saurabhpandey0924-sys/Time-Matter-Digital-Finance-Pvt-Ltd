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
  UserCircle2,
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
    <header className="sticky top-0 z-40 border-b border-[#DCEBFA] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 text-[#0F2942] focus:outline-none"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0284C7] to-[#0EA5E9] text-white shadow-sm">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                d="M12 3v9l6 3.5"
                stroke="#FFFFFF"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="#E0F2FE"
                strokeWidth="1.8"
              />
            </svg>
          </div>
          <div className="truncate">
            <span className="block truncate text-base font-bold tracking-tight text-[#0F2942] sm:text-lg">
              {COMPANY_INFO.shortName}
            </span>
            <span className="hidden text-[11px] font-medium tracking-wide text-[#0369A1] sm:block">
              Digital Finance Pvt. Ltd.
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Primary">
          {publicNavLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[14px] font-semibold text-[#33516E] transition-colors hover:text-[#0284C7]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="font-regional relative flex items-center rounded-xl border border-[#BAE6FD] bg-[#F0F7FF] px-3 py-1.5">
            <Globe className="mr-1.5 h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
            <select
              aria-label={t.nav.language}
              value={lang}
              onChange={(e) => setLang(e.target.value as SupportedLang)}
              className="font-regional cursor-pointer bg-transparent pr-1 text-xs font-semibold text-[#0F2942] focus:outline-none"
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#BAE6FD] bg-[#F0F7FF] px-3.5 py-2 text-xs font-semibold text-[#0369A1] transition-colors hover:bg-[#E0F2FE]"
              >
                <ShieldCheck className="h-4 w-4 text-[#0284C7]" />
                <span>{portalLabel}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1 rounded-xl px-2.5 py-2 text-xs font-semibold text-[#47637E] transition-colors hover:bg-[#F0F7FF] hover:text-[#0F2942]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{t.nav.signOut}</span>
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#BAE6FD] bg-white px-4 py-2 text-sm font-semibold text-[#0369A1] transition-colors hover:bg-[#F0F7FF]"
            >
              <UserCircle2 className="h-4 w-4 text-[#0284C7]" />
              <span>{t.nav.portalLogin}</span>
            </Link>
          )}

          <Link
            href="/apply"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#0284C7]/20 transition-all hover:bg-[#0369A1]"
          >
            <span>{t.nav.applyOnline}</span>
            <ArrowUpRight className="h-4 w-4 text-[#E0F2FE]" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#F0F7FF] text-[#0369A1] hover:bg-[#E0F2FE] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#DCEBFA] bg-white px-5 py-5 shadow-lg lg:hidden">
          <div className="font-regional mb-4 flex items-center justify-between rounded-xl border border-[#BAE6FD] bg-[#F0F7FF] px-3.5 py-2.5">
            <span className="flex items-center gap-2 text-xs font-semibold text-[#0F2942]">
              <Globe className="h-4 w-4 text-[#0284C7]" />
              <span>{t.nav.language}</span>
            </span>
            <select
              aria-label={t.nav.language}
              value={lang}
              onChange={(e) => setLang(e.target.value as SupportedLang)}
              className="font-regional rounded-lg border border-[#BAE6FD] bg-white px-2.5 py-1 text-xs font-semibold text-[#0F2942]"
            >
              {SUPPORTED_LANGUAGES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.nativeLabel}
                </option>
              ))}
            </select>
          </div>

          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {publicNavLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#33516E] hover:bg-[#F0F7FF] hover:text-[#0284C7]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-2.5 border-t border-[#DCEBFA] pt-4">
            {currentUser ? (
              <>
                <Link
                  href={portalHref}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#BAE6FD] bg-[#F0F7FF] px-4 py-2.5 text-sm font-semibold text-[#0369A1]"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>{portalLabel}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700"
                >
                  <LogOut className="h-4 w-4" />
                  <span>
                    {t.nav.signOut} ({currentUser.role})
                  </span>
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-semibold text-[#0369A1]"
              >
                <UserCircle2 className="h-4 w-4" />
                <span>{t.nav.portalLogin}</span>
              </Link>
            )}
            <Link
              href="/apply"
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <span>{t.nav.applyOnline}</span>
              <ArrowUpRight className="h-4 w-4 text-[#E0F2FE]" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
