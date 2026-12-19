"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Calculator,
  Home,
  LayoutDashboard,
  PlusCircle,
  ShieldCheck,
  UserCircle2,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { UserRole } from "@/lib/types";

export interface PortalNavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  href?: string;
  count?: number;
}

interface PortalShellProps {
  roleLabel: string;
  userName: string;
  userMeta: string;
  primaryNav: PortalNavItem[];
  headerActions?: React.ReactNode;
  pageTitle: string;
  pageSubtitle?: string;
  children: React.ReactNode;
  currentRole?: UserRole;
}

export function PortalShell({
  roleLabel,
  userName,
  userMeta,
  primaryNav,
  headerActions,
  pageTitle,
  pageSubtitle,
  children,
}: PortalShellProps) {
  const pathname = usePathname();
  const { t, ext } = useLanguage();

  const workspaceSwitchers = [
    {
      label: t.nav.customerPortal,
      href: "/customer",
      icon: <UserCircle2 className="h-4 w-4" strokeWidth={1.5} />,
    },
    {
      label: t.nav.agentDashboard,
      href: "/agent",
      icon: <Briefcase className="h-4 w-4" strokeWidth={1.5} />,
    },
    {
      label: t.nav.adminConsole,
      href: "/admin",
      icon: <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />,
    },
  ];

  const shortcutLinks = [
    {
      label: t.nav.applyOnline,
      href: "/apply",
      icon: <PlusCircle className="h-4 w-4" strokeWidth={1.5} />,
    },
    {
      label: t.nav.calculator,
      href: "/#calculator",
      icon: <Calculator className="h-4 w-4" strokeWidth={1.5} />,
    },
    {
      label: ext.portalUi.publicWebsite,
      href: "/",
      icon: <Home className="h-4 w-4" strokeWidth={1.5} />,
    },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F4F5F7]">
      <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row">
        {/* Desktop 240px Sidebar */}
        <aside className="hidden w-60 shrink-0 flex-col justify-between border-r border-[#111827]/[0.08] bg-[#F8F9FB] px-4 py-6 lg:flex">
          <div>
            <div className="rounded-xl border border-[#111827]/[0.08] bg-white p-3.5 shadow-[0_1px_2px_rgba(17,24,39,0.04)]">
              <div className="flex items-center gap-2 text-[12px] font-medium text-[#24427A]">
                <LayoutDashboard className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                <span className="truncate">{roleLabel}</span>
              </div>
              <p className="mt-1 truncate text-[14px] font-medium text-[#111827]">
                {userName}
              </p>
              <p className="truncate text-[12px] text-[#64748B]">{userMeta}</p>
            </div>

            <p className="mb-2 mt-6 px-2 text-[12px] font-medium text-[#64748B]">
              {ext.portalUi.workspaceLabel}
            </p>
            <nav className="space-y-1" aria-label="Workspace views">
              {primaryNav.map((item) => {
                const baseCls =
                  "flex h-9 w-full items-center justify-between rounded-lg px-2.5 text-[14px] transition-colors duration-150";
                const stateCls = item.active
                  ? "border border-[#111827]/[0.08] bg-white font-medium text-[#111827] shadow-[0_1px_2px_rgba(17,24,39,0.04)]"
                  : "font-normal text-[#374151] hover:bg-[#EBEEF2] hover:text-[#111827]";

                const inner = (
                  <>
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`flex w-4 shrink-0 items-center justify-center ${
                          item.active ? "text-[#24427A]" : "text-[#64748B]"
                        }`}
                      >
                        {item.icon}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </span>
                    {typeof item.count === "number" && (
                      <span className="ml-2 font-mono text-[12px] text-[#64748B] tabular-nums">
                        {item.count}
                      </span>
                    )}
                  </>
                );

                if (item.href) {
                  return (
                    <Link key={item.id} href={item.href} className={`${baseCls} ${stateCls}`}>
                      {inner}
                    </Link>
                  );
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.onClick}
                    className={`${baseCls} ${stateCls}`}
                  >
                    {inner}
                  </button>
                );
              })}
            </nav>

            <p className="mb-2 mt-6 px-2 text-[12px] font-medium text-[#64748B]">
              {ext.portalUi.portalsLabel}
            </p>
            <nav className="space-y-1" aria-label="Portal switchers">
              {workspaceSwitchers.map((item) => {
                const isCurrent = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-[14px] transition-colors duration-150 ${
                      isCurrent
                        ? "border border-[#111827]/[0.08] bg-white font-medium text-[#111827]"
                        : "text-[#374151] hover:bg-[#EBEEF2] hover:text-[#111827]"
                    }`}
                  >
                    <span
                      className={`flex w-4 shrink-0 items-center justify-center ${
                        isCurrent ? "text-[#24427A]" : "text-[#64748B]"
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <p className="mb-2 mt-6 px-2 text-[12px] font-medium text-[#64748B]">
              {ext.portalUi.quickToolsLabel}
            </p>
            <nav className="space-y-1" aria-label="Quick tools">
              {shortcutLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-[14px] text-[#374151] transition-colors duration-150 hover:bg-[#EBEEF2] hover:text-[#111827]"
                >
                  <span className="flex w-4 shrink-0 items-center justify-center text-[#64748B]">
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="mt-8 border-t border-[#111827]/[0.08] pt-4">
            <p className="px-2 text-[12px] leading-relaxed text-[#64748B]">
              {ext.portalUi.sidebarNote}
            </p>
          </div>
        </aside>

        {/* Main Workspace Area */}
        <div className="min-w-0 flex-1 px-5 py-6 sm:px-8 sm:py-8">
          <div className="mb-6 flex flex-wrap items-center gap-2 border-b border-[#111827]/[0.08] pb-4 lg:hidden">
            {primaryNav.map((item) =>
              item.href ? (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`inline-flex h-9 items-center gap-2 rounded-lg px-3 text-[13px] font-medium ${
                    item.active
                      ? "bg-[#111827] text-white"
                      : "border border-[#111827]/[0.1] bg-white text-[#374151]"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  className={`inline-flex h-9 items-center gap-2 rounded-lg px-3 text-[13px] font-medium ${
                    item.active
                      ? "bg-[#111827] text-white"
                      : "border border-[#111827]/[0.1] bg-white text-[#374151]"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              )
            )}
          </div>

          <header className="mb-6 flex flex-col justify-between gap-4 border-b border-[#111827]/[0.08] pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-medium text-[#24427A]">{roleLabel}</p>
              <h1 className="mt-1 text-[28px] font-semibold leading-tight tracking-[-0.015em] text-[#111827] sm:text-[32px]">
                {pageTitle}
              </h1>
              {pageSubtitle && (
                <p className="mt-1 text-[14px] text-[#64748B]">{pageSubtitle}</p>
              )}
            </div>
            {headerActions && (
              <div className="flex flex-wrap items-center gap-2.5">
                {headerActions}
              </div>
            )}
          </header>

          <div className="space-y-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
