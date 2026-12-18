"use client";

import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Briefcase,
  Lock,
  ShieldCheck,
  UserCircle2,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { DEMO_USERS } from "@/lib/seed-data";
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

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-[#DCEBFA] bg-white p-7 shadow-xl sm:p-10">
      <div className="text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0284C7] text-white shadow-sm">
          <Lock className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-[#0F2942]">
          {t.portals.loginTitle}
        </h1>
        <p className="mt-1.5 text-xs text-[#47637E]">{t.portals.loginSub}</p>
      </div>

      <div className="mt-7 grid grid-cols-3 gap-1.5 rounded-xl border border-[#DCEBFA] bg-[#F0F7FF] p-1.5">
        {(
          [
            { id: "customer", label: "Customer", icon: UserCircle2 },
            { id: "agent", label: "Agent Desk", icon: Briefcase },
            { id: "admin", label: "Admin", icon: ShieldCheck },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleRoleSwitch(item.id)}
              className={`flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2.5 text-xs font-bold transition-all ${
                role === item.id
                  ? "bg-[#0284C7] text-white shadow-xs"
                  : "text-[#33516E] hover:text-[#0F2942]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label htmlFor="login-id" className="block text-xs font-bold text-[#0F2942]">
            Email or Registered Mobile
          </label>
          <input
            id="login-id"
            type="text"
            autoComplete="username"
            required
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="login-pw" className="block text-xs font-bold text-[#0F2942]">
            Password
          </label>
          <input
            id="login-pw"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0369A1]"
        >
          <span>Sign In to {role.toUpperCase()} Portal</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      <div className="mt-6 rounded-xl border border-[#DCEBFA] bg-[#F4F9FF] p-4 text-xs leading-relaxed text-[#47637E]">
        <p className="font-bold text-[#0369A1]">Encrypted Role Access</p>
        <p className="mt-1">
          Select Customer, Agent Desk, or Admin role above to enter your workspace.
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="bg-gradient-to-b from-[#F0F7FF] to-white px-5 py-16 sm:px-8">
      <Suspense fallback={<div className="mx-auto h-96 max-w-md rounded-2xl bg-white" />}>
        <LoginFormContent />
      </Suspense>
    </div>
  );
}
