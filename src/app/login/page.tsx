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
  const { t } = useLanguage();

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
    customer: "Customer",
    agent: "Agent Desk",
    admin: "Admin",
  };

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-[#0F2942]/[0.08] bg-white p-7 shadow-[0_8px_24px_rgba(15,41,66,0.06)] sm:p-9">
      <div className="text-center">
        <Image
          src={assetPath("/images/logo.png")}
          alt={COMPANY_INFO.brandName}
          width={323}
          height={86}
          className="mx-auto h-10 w-auto object-contain"
        />
        <h1 className="mt-4 text-[22px] font-semibold tracking-[-0.015em] text-[#0F2942]">
          {t.portals.loginTitle}
        </h1>
        <p className="mt-1.5 text-[13px] text-[#5C738A]">{t.portals.loginSub}</p>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-1 rounded-xl border border-[#0F2942]/[0.08] bg-[#F6F8FA] p-1">
        {(
          [
            { id: "customer", label: "Customer", icon: UserCircle2 },
            { id: "agent", label: "Agent Desk", icon: Briefcase },
            { id: "admin", label: "Admin", icon: ShieldCheck },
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
                  ? "border border-[#0F2942]/[0.08] bg-white text-[#0F2942] shadow-[0_1px_2px_rgba(15,41,66,0.04)]"
                  : "text-[#5C738A] hover:text-[#0F2942]"
              }`}
            >
              <Icon
                className={`h-3.5 w-3.5 ${active ? "text-[#0284C7]" : "text-[#5C738A]"}`}
                strokeWidth={1.5}
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="login-id" className="block text-[13px] font-medium text-[#0F2942]">
            Email or registered mobile
          </label>
          <input
            id="login-id"
            type="text"
            autoComplete="username"
            required
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-lg border border-[#0F2942]/[0.12] bg-[#FAFBFD] px-3.5 text-[14px] text-[#0F2942] transition-colors duration-150 focus:border-[#0284C7] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="login-pw" className="block text-[13px] font-medium text-[#0F2942]">
            Password
          </label>
          <input
            id="login-pw"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-lg border border-[#0F2942]/[0.12] bg-[#FAFBFD] px-3.5 text-[14px] text-[#0F2942] transition-colors duration-150 focus:border-[#0284C7] focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0284C7] px-5 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#0369A1] active:scale-[0.98]"
        >
          <span>Sign in to {roleLabels[role]} Portal</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </form>

      <div className="mt-6 rounded-xl border border-[#0F2942]/[0.08] bg-[#FAFBFD] p-4 text-[12px] leading-relaxed text-[#5C738A]">
        <p className="font-medium text-[#0F2942]">Role workspace access</p>
        <p className="mt-0.5">
          Select Customer, Agent Desk, or Admin above to enter your workspace.
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F5F8FC] px-5 py-16 sm:px-8">
      <Suspense
        fallback={
          <div className="mx-auto h-96 max-w-md rounded-2xl border border-[#0F2942]/[0.08] bg-white" />
        }
      >
        <LoginFormContent />
      </Suspense>
    </div>
  );
}
