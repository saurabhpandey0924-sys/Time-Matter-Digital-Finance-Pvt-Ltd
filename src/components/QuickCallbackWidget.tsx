"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, MessageSquare } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { COMPANY_INFO } from "@/lib/seed-data";
import { usePortalStore } from "@/lib/store";
import type { LoanCategorySlug } from "@/lib/types";
import { callbackRequestSchema } from "@/lib/validation";

export function QuickCallbackWidget() {
  const { loanProducts, submitCallbackRequest } = usePortalStore();
  const { t, ext, lang } = useLanguage();

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [loanCategory, setLoanCategory] = useState<LoanCategorySlug>("personal");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const parsed = callbackRequestSchema.safeParse({
      fullName,
      mobile,
      loanCategory,
    });

    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message ?? "Check required fields");
      return;
    }

    submitCallbackRequest({
      fullName: parsed.data.fullName,
      mobile: parsed.data.mobile,
      loanCategory: parsed.data.loanCategory,
      preferredLanguage: lang,
    });

    setFullName("");
    setMobile("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-[#24427A]/20 bg-[#EEF2F7]/60 p-5">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[#24427A]"
            strokeWidth={1.5}
          />
          <div>
            <p className="text-[15px] font-semibold text-[#111827]">
              {ext.callback.successTitle}
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-[#374151]">
              {ext.callback.successBody}
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-3 text-[13px] font-medium text-[#24427A] hover:underline"
            >
              {ext.callback.anotherBtn}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#111827]/[0.08] bg-[#F8F9FB] p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[12px] font-medium text-[#24427A]">
            {ext.callback.eyebrow}
          </p>
          <h3 className="mt-0.5 text-[16px] font-semibold text-[#111827]">
            {ext.callback.title}
          </h3>
        </div>
        <a
          href={COMPANY_INFO.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#16A34A]/25 bg-white px-3 text-[12px] font-medium text-[#166534] transition-colors duration-150 hover:bg-[#F0FDF4]"
        >
          <MessageSquare className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>{ext.callback.whatsappBtn}</span>
        </a>
      </div>

      <p className="mt-1.5 text-[13px] text-[#64748B]">{ext.callback.subtitle}</p>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label
            htmlFor="cb-name"
            className="block text-[12px] font-medium text-[#374151]"
          >
            {ext.callback.nameLabel}
          </label>
          <input
            id="cb-name"
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Aarav Deshmukh"
            className="mt-1 h-9 w-full rounded-lg border border-[#111827]/[0.12] bg-white px-3 text-[13px] text-[#111827] focus:border-[#24427A] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="cb-mobile"
            className="block text-[12px] font-medium text-[#374151]"
          >
            {ext.callback.mobileLabel}
          </label>
          <input
            id="cb-mobile"
            type="tel"
            maxLength={10}
            autoComplete="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
            placeholder="9820411223"
            className="mt-1 h-9 w-full rounded-lg border border-[#111827]/[0.12] bg-white px-3 text-[13px] text-[#111827] tabular-nums focus:border-[#24427A] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="cb-loan"
            className="block text-[12px] font-medium text-[#374151]"
          >
            {ext.callback.loanLabel}
          </label>
          <select
            id="cb-loan"
            value={loanCategory}
            onChange={(e) => setLoanCategory(e.target.value as LoanCategorySlug)}
            className="mt-1 h-9 w-full rounded-lg border border-[#111827]/[0.12] bg-white px-2.5 text-[13px] font-medium text-[#111827] focus:border-[#24427A] focus:outline-none"
          >
            {loanProducts.map((p) => (
              <option key={p.slug} value={p.slug}>
                {t.loanNames[p.slug]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {errorMsg && <p className="mt-2 text-[12px] text-rose-700">{errorMsg}</p>}

      <button
        type="submit"
        className="mt-3.5 inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#24427A] px-4 text-[13px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#1B325E] active:scale-[0.98]"
      >
        <span>{ext.callback.submitBtn}</span>
        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
    </form>
  );
}
