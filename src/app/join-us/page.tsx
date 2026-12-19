"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, UploadCloud } from "lucide-react";
import { usePortalStore } from "@/lib/store";
import { joinUsSchema } from "@/lib/validation";

export default function JoinUsPage() {
  const { submitJoinRequest } = usePortalStore();

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [qualification, setQualification] = useState("");
  const [experienceYears, setExperienceYears] = useState<number>(1);
  const [lastOrganization, setLastOrganization] = useState("");
  const [joiningDate, setJoiningDate] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const parsed = joinUsSchema.safeParse({
      fullName,
      mobile,
      email,
      city,
      qualification,
      experienceYears,
      lastOrganization,
      joiningDate,
      consentAccepted,
    });

    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    submitJoinRequest({
      fullName: parsed.data.fullName,
      mobile: parsed.data.mobile,
      email: parsed.data.email,
      city: parsed.data.city,
      qualification: parsed.data.qualification,
      experienceYears: parsed.data.experienceYears,
      lastOrganization: parsed.data.lastOrganization,
      joiningDate: parsed.data.joiningDate,
    });
    setSubmitted(true);
  };

  const inputCls =
    "mt-1.5 h-10 w-full rounded-lg border border-[#111827]/[0.12] bg-[#F8F9FB] px-3.5 text-[14px] text-[#111827] transition-colors duration-150 focus:border-[#24427A] focus:bg-white focus:outline-none";

  if (submitted) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-[#F7F8FA] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-xl rounded-2xl border border-[#111827]/[0.08] bg-white p-8 text-center shadow-[0_1px_2px_rgba(17,24,39,0.04)]">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF2F7] text-[#24427A]">
            <BadgeCheck className="h-6 w-6" strokeWidth={1.5} />
          </div>
          <h1 className="mt-4 text-[22px] font-semibold text-[#111827]">
            Joining application received
          </h1>
          <p className="mt-2 text-[14px] text-[#64748B]">
            Thank you, <strong className="font-medium text-[#111827]">{fullName}</strong>.
            Your onboarding request is queued for HR & Operations review.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/admin"
              className="inline-flex h-10 items-center rounded-lg bg-[#24427A] px-5 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#1B325E] active:scale-[0.98]"
            >
              Open Admin Console
            </Link>
            <Link
              href="/"
              className="inline-flex h-10 items-center rounded-lg border border-[#111827]/[0.12] px-5 text-[14px] font-medium text-[#374151] transition-colors duration-150 hover:bg-[#F7F8FA]"
            >
              Back to home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F7F8FA] px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-3xl rounded-2xl border border-[#111827]/[0.08] bg-white p-7 shadow-[0_1px_2px_rgba(17,24,39,0.04)] sm:p-10">
        <p className="text-[13px] font-medium text-[#24427A]">
          Careers & agent onboarding
        </p>
        <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-[#111827]">
          Join Time Matter Digital Finance Pvt. Ltd.
        </h1>
        <p className="mt-2 text-[14px] text-[#64748B]">
          Submit your candidate profile and resume (.pdf, .doc, .docx)
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="j-name" className="block text-[13px] font-medium text-[#111827]">
                Full name*
              </label>
              <input
                id="j-name"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={inputCls}
              />
              {errors.fullName && <p className="mt-1 text-[12px] text-rose-700">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="j-mobile" className="block text-[13px] font-medium text-[#111827]">
                10-digit mobile number*
              </label>
              <input
                id="j-mobile"
                type="tel"
                maxLength={10}
                autoComplete="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                className={`${inputCls} tabular-nums`}
              />
              {errors.mobile && <p className="mt-1 text-[12px] text-rose-700">{errors.mobile}</p>}
            </div>

            <div>
              <label htmlFor="j-email" className="block text-[13px] font-medium text-[#111827]">
                Personal email*
              </label>
              <input
                id="j-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputCls}
              />
              {errors.email && <p className="mt-1 text-[12px] text-rose-700">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="j-city" className="block text-[13px] font-medium text-[#111827]">
                City / residential area*
              </label>
              <input
                id="j-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={inputCls}
              />
              {errors.city && <p className="mt-1 text-[12px] text-rose-700">{errors.city}</p>}
            </div>

            <div>
              <label htmlFor="j-qual" className="block text-[13px] font-medium text-[#111827]">
                Highest qualification*
              </label>
              <input
                id="j-qual"
                type="text"
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                placeholder="B.Com / MBA Finance"
                className={inputCls}
              />
              {errors.qualification && (
                <p className="mt-1 text-[12px] text-rose-700">{errors.qualification}</p>
              )}
            </div>

            <div>
              <label htmlFor="j-exp" className="block text-[13px] font-medium text-[#111827]">
                Work experience (years)*
              </label>
              <input
                id="j-exp"
                type="number"
                min={0}
                max={45}
                value={experienceYears}
                onChange={(e) => setExperienceYears(Math.max(0, Number(e.target.value)))}
                className={`${inputCls} tabular-nums`}
              />
            </div>

            <div>
              <label htmlFor="j-org" className="block text-[13px] font-medium text-[#111827]">
                Last organization*
              </label>
              <input
                id="j-org"
                type="text"
                value={lastOrganization}
                onChange={(e) => setLastOrganization(e.target.value)}
                className={inputCls}
              />
              {errors.lastOrganization && (
                <p className="mt-1 text-[12px] text-rose-700">{errors.lastOrganization}</p>
              )}
            </div>

            <div>
              <label htmlFor="j-date" className="block text-[13px] font-medium text-[#111827]">
                Preferred joining date*
              </label>
              <input
                id="j-date"
                type="date"
                value={joiningDate}
                onChange={(e) => setJoiningDate(e.target.value)}
                className={inputCls}
              />
              {errors.joiningDate && (
                <p className="mt-1 text-[12px] text-rose-700">{errors.joiningDate}</p>
              )}
            </div>
          </div>

          <div>
            <label className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-[#111827]/20 bg-[#F8F9FB] px-4 text-[13px] font-medium text-[#1B325E] transition-colors duration-150 hover:border-[#24427A]">
              <UploadCloud className="h-4 w-4 text-[#24427A]" strokeWidth={1.5} />
              <span>
                {resumeName
                  ? `Resume selected: ${resumeName}`
                  : "Upload resume / CV (.pdf, .doc, .docx)"}
              </span>
              <input
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(e) => setResumeName(e.target.files?.[0]?.name ?? "")}
                className="sr-only"
              />
            </label>
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 text-[13px] text-[#374151]">
            <input
              type="checkbox"
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-[#111827]/20 text-[#24427A]"
            />
            <span>
              I consent to background and KYC verification under Time Matter Digital
              Finance Pvt. Ltd.{" "}
              <Link href="/privacy-policy" className="font-medium text-[#24427A] underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.consentAccepted && (
            <p className="text-[12px] text-rose-700">{errors.consentAccepted}</p>
          )}

          <button
            type="submit"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#24427A] px-5 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#1B325E] active:scale-[0.98]"
          >
            <span>Submit onboarding form</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </form>
      </div>
    </div>
  );
}
