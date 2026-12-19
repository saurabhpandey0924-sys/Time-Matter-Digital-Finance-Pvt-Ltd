"use client";

import React, { Suspense, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Briefcase,
  ShieldCheck,
  UserCircle2,
} from "lucide-react";
import { assetPath } from "@/lib/assets";
import { useLanguage } from "@/lib/i18n";
import { COMPANY_INFO, DEMO_USERS } from "@/lib/seed-data";
import { usePortalStore } from "@/lib/store";
import type { UserRole } from "@/lib/types";

function LoginFormContent() {
  const searchParams = useSearchParams();
  const initialRoleParam = searchParams.get("role");
  const initialRole: UserRole =
    initialRoleParam === "agent" || initialRoleParam === "admin"
      ? initialRoleParam
      : "customer";

  const router = useRouter();
  const { loginAsRole } = usePortalStore();
  const { t, ext } = useLanguage();

  const [role, setRole] = useState<UserRole>(initialRole);
  const [identifier, setIdentifier] = useState(DEMO_USERS[initialRole].email);
  const [password, setPassword] = useState("TimeMatter@2026");

  const handleRoleSwitch = (nextRole: UserRole) => {
    setRole(nextRole);
    setIdentifier(DEMO_USERS[nextRole].email);
  };

  const routeAfterLogin = (targetRole: UserRole) => {
    if (targetRole === "agent") router.push("/agent");
    else if (targetRole === "admin") router.push("/admin");
    else router.push("/customer");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsRole(role, {
      email: identifier.trim() || DEMO_USERS[role].email,
    });
    routeAfterLogin(role);
  };

  const roleLabels: Record<UserRole, string> = {
    customer: ext.portalUi.roleCustomer,
    agent: ext.portalUi.roleAgent,
    admin: ext.portalUi.roleAdmin,
  };

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-[#111827]/[0.08] bg-white p-7 shadow-[0_8px_24px_rgba(17,24,39,0.06)] sm:p-9">
      <div className="text-center">
        <Image
          src={assetPath("/images/logo.png")}
          alt={COMPANY_INFO.brandName}
          width={323}
          height={86}
          className="mx-auto h-10 w-auto object-contain"
        />
        <h1 className="mt-4 text-[22px] font-semibold tracking-[-0.015em] text-[#111827]">
          {t.portals.loginTitle}
        </h1>
        <p className="mt-1.5 text-[13px] text-[#64748B]">{t.portals.loginSub}</p>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-1 rounded-xl border border-[#111827]/[0.08] bg-[#F4F5F7] p-1">
        {(
          [
            { id: "customer", label: ext.portalUi.roleCustomer, icon: UserCircle2 },
            { id: "agent", label: ext.portalUi.roleAgent, icon: Briefcase },
            { id: "admin", label: ext.portalUi.roleAdmin, icon: ShieldCheck },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = role === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleRoleSwitch(item.id)}
              className={`flex h-9 items-center justify-center gap-1.5 rounded-lg px-2 text-[12px] font-medium transition-colors duration-150 ${
                active
                  ? "border border-[#111827]/[0.08] bg-white text-[#111827] shadow-[0_1px_2px_rgba(17,24,39,0.04)]"
                  : "text-[#64748B] hover:text-[#111827]"
              }`}
            >
              <Icon
                className={`h-3.5 w-3.5 ${active ? "text-[#24427A]" : "text-[#64748B]"}`}
                strokeWidth={1.5}
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="login-id" className="block text-[13px] font-medium text-[#111827]">
            {ext.portalUi.emailOrMobileLabel}
          </label>
          <input
            id="login-id"
            type="text"
            autoComplete="username"
            required
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-lg border border-[#111827]/[0.12] bg-[#F8F9FB] px-3.5 text-[14px] text-[#111827] transition-colors duration-150 focus:border-[#24427A] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="login-pw" className="block text-[13px] font-medium text-[#111827]">
            {ext.portalUi.passwordLabel}
          </label>
          <input
            id="login-pw"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-lg border border-[#111827]/[0.12] bg-[#F8F9FB] px-3.5 text-[14px] text-[#111827] transition-colors duration-150 focus:border-[#24427A] focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#24427A] px-5 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#1B325E] active:scale-[0.98]"
        >
          <span>
            {ext.portalUi.signInBtnPrefix} {roleLabels[role]} {ext.portalUi.portalSuffix}
          </span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </form>

      <div className="mt-6 rounded-xl border border-[#111827]/[0.08] bg-[#F8F9FB] p-4 text-[12px] leading-relaxed text-[#64748B]">
        <p className="font-medium text-[#111827]">Role workspace access</p>
        <p className="mt-0.5">
          Select Customer, Agent Desk, or Admin above to enter your workspace.
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F7F8FA] px-5 py-16 sm:px-8">
      <Suspense
        fallback={
          <div className="mx-auto h-96 max-w-md rounded-2xl border border-[#111827]/[0.08] bg-white" />
        }
      >
        <LoginFormContent />
      </Suspense>
    </div>
  );
}
