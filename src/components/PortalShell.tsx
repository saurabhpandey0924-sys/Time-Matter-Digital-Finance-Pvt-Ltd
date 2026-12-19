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

  const workspaceSwitchers = [
    {
      label: "Customer Portal",
      href: "/customer",
      icon: <UserCircle2 className="h-4 w-4" strokeWidth={1.5} />,
    },
    {
      label: "Agent Desk",
      href: "/agent",
      icon: <Briefcase className="h-4 w-4" strokeWidth={1.5} />,
    },
    {
      label: "Admin Console",
      href: "/admin",
      icon: <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />,
    },
  ];

  const shortcutLinks = [
    {
      label: "Apply Online",
      href: "/apply",
      icon: <PlusCircle className="h-4 w-4" strokeWidth={1.5} />,
    },
    {
      label: "Smart EMI & KYC",
      href: "/#calculator",
      icon: <Calculator className="h-4 w-4" strokeWidth={1.5} />,
    },
    {
      label: "Public Website",
      href: "/",
      icon: <Home className="h-4 w-4" strokeWidth={1.5} />,
    },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F6F8FA]">
      <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row">
        {/* Desktop 240px Sidebar */}
        <aside className="hidden w-60 shrink-0 flex-col justify-between border-r border-[#0F2942]/[0.08] bg-[#FAFBFD] px-4 py-6 lg:flex">
          <div>
            <div className="rounded-xl border border-[#0F2942]/[0.08] bg-white p-3.5 shadow-[0_1px_2px_rgba(15,41,66,0.04)]">
              <div className="flex items-center gap-2 text-[12px] font-medium text-[#0284C7]">
                <LayoutDashboard className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                <span>{roleLabel}</span>
              </div>
              <p className="mt-1 truncate text-[14px] font-medium text-[#0F2942]">
                {userName}
              </p>
              <p className="truncate text-[12px] text-[#5C738A]">{userMeta}</p>
            </div>

            <p className="mb-2 mt-6 px-2 text-[12px] font-medium text-[#5C738A]">
              Workspace
            </p>
            <nav className="space-y-1" aria-label="Workspace views">
              {primaryNav.map((item) => {
                const baseCls =
                  "flex h-9 w-full items-center justify-between rounded-lg px-2.5 text-[14px] transition-colors duration-150";
                const stateCls = item.active
                  ? "border border-[#0F2942]/[0.08] bg-white font-medium text-[#0F2942] shadow-[0_1px_2px_rgba(15,41,66,0.04)]"
                  : "font-normal text-[#334E68] hover:bg-[#EEF3F8] hover:text-[#0F2942]";

                const inner = (
                  <>
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`flex w-4 shrink-0 items-center justify-center ${
                          item.active ? "text-[#0284C7]" : "text-[#5C738A]"
                        }`}
                      >
                        {item.icon}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </span>
                    {typeof item.count === "number" && (
                      <span className="ml-2 font-mono text-[12px] text-[#5C738A] tabular-nums">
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

            <p className="mb-2 mt-6 px-2 text-[12px] font-medium text-[#5C738A]">
              Portals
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
                        ? "border border-[#0F2942]/[0.08] bg-white font-medium text-[#0F2942]"
                        : "text-[#334E68] hover:bg-[#EEF3F8] hover:text-[#0F2942]"
                    }`}
                  >
                    <span
                      className={`flex w-4 shrink-0 items-center justify-center ${
                        isCurrent ? "text-[#0284C7]" : "text-[#5C738A]"
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <p className="mb-2 mt-6 px-2 text-[12px] font-medium text-[#5C738A]">
              Quick tools
            </p>
            <nav className="space-y-1" aria-label="Quick tools">
              {shortcutLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-[14px] text-[#334E68] transition-colors duration-150 hover:bg-[#EEF3F8] hover:text-[#0F2942]"
                >
                  <span className="flex w-4 shrink-0 items-center justify-center text-[#5C738A]">
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="mt-8 border-t border-[#0F2942]/[0.08] pt-4">
            <p className="px-2 text-[12px] leading-relaxed text-[#5C738A]">
              PAN & masked Aadhaar validation enabled across all desks.
            </p>
          </div>
        </aside>

        {/* Main Workspace Area */}
        <div className="min-w-0 flex-1 px-5 py-6 sm:px-8 sm:py-8">
          {/* Mobile Workspace Tabs */}
          <div className="mb-6 flex flex-wrap items-center gap-2 border-b border-[#0F2942]/[0.08] pb-4 lg:hidden">
            {primaryNav.map((item) =>
              item.href ? (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`inline-flex h-9 items-center gap-2 rounded-lg px-3 text-[13px] font-medium ${
                    item.active
                      ? "bg-[#0F2942] text-white"
                      : "border border-[#0F2942]/[0.1] bg-white text-[#334E68]"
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
                      ? "bg-[#0F2942] text-white"
                      : "border border-[#0F2942]/[0.1] bg-white text-[#334E68]"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              )
            )}
          </div>

          <header className="mb-6 flex flex-col justify-between gap-4 border-b border-[#0F2942]/[0.08] pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-medium text-[#0284C7]">{roleLabel}</p>
              <h1 className="mt-1 text-[28px] font-semibold leading-tight tracking-[-0.015em] text-[#0F2942] sm:text-[32px]">
                {pageTitle}
              </h1>
              {pageSubtitle && (
                <p className="mt-1 text-[14px] text-[#5C738A]">{pageSubtitle}</p>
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
