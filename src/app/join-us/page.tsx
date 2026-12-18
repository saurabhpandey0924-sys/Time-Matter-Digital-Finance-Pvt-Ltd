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

  if (submitted) {
    return (
      <div className="bg-gradient-to-b from-[#F0F7FF] to-white px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#BAE6FD] bg-white p-9 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0284C7]">
            <BadgeCheck className="h-7 w-7" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#0F2942]">
            Joining Application Received
          </h1>
          <p className="mt-2.5 text-sm text-[#47637E]">
            Thank you, <strong>{fullName}</strong>. Your onboarding request is now
            queued for HR & Operations review.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/admin"
              className="rounded-xl bg-[#0284C7] px-5 py-3 text-sm font-bold text-white hover:bg-[#0369A1]"
            >
              Open Admin Console
            </Link>
            <Link
              href="/"
              className="rounded-xl border border-[#BAE6FD] px-5 py-3 text-sm font-semibold text-[#0369A1] hover:bg-[#F0F7FF]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-[#F0F7FF] via-white to-white px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-3xl rounded-2xl border border-[#DCEBFA] bg-white p-7 shadow-sm sm:p-10">
        <span className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
          Careers & Agent Onboarding
        </span>
        <h1 className="mt-2 text-3xl font-bold text-[#0F2942]">
          Join Time Matter Digital Finance Pvt. Ltd.
        </h1>
        <p className="mt-2 text-sm text-[#47637E]">
          Submit your candidate profile & resume (`.pdf`, `.doc`, `.docx`).
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="j-name" className="block text-xs font-bold text-[#0F2942]">
                Full Name*
              </label>
              <input
                id="j-name"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942]"
              />
              {errors.fullName && <p className="mt-1 text-xs text-rose-700">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="j-mobile" className="block text-xs font-bold text-[#0F2942]">
                10-Digit Mobile No*
              </label>
              <input
                id="j-mobile"
                type="tel"
                maxLength={10}
                autoComplete="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942]"
              />
              {errors.mobile && <p className="mt-1 text-xs text-rose-700">{errors.mobile}</p>}
            </div>

            <div>
              <label htmlFor="j-email" className="block text-xs font-bold text-[#0F2942]">
                Personal Email*
              </label>
              <input
                id="j-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942]"
              />
              {errors.email && <p className="mt-1 text-xs text-rose-700">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="j-city" className="block text-xs font-bold text-[#0F2942]">
                City / Residential Area*
              </label>
              <input
                id="j-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942]"
              />
              {errors.city && <p className="mt-1 text-xs text-rose-700">{errors.city}</p>}
            </div>

            <div>
              <label htmlFor="j-qual" className="block text-xs font-bold text-[#0F2942]">
                Highest Qualification*
              </label>
              <input
                id="j-qual"
                type="text"
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                placeholder="e.g. B.Com / MBA Finance"
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942]"
              />
              {errors.qualification && (
                <p className="mt-1 text-xs text-rose-700">{errors.qualification}</p>
              )}
            </div>

            <div>
              <label htmlFor="j-exp" className="block text-xs font-bold text-[#0F2942]">
                Work Experience (Years)*
              </label>
              <input
                id="j-exp"
                type="number"
                min={0}
                max={45}
                value={experienceYears}
                onChange={(e) => setExperienceYears(Math.max(0, Number(e.target.value)))}
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942]"
              />
            </div>

            <div>
              <label htmlFor="j-org" className="block text-xs font-bold text-[#0F2942]">
                Last Organization*
              </label>
              <input
                id="j-org"
                type="text"
                value={lastOrganization}
                onChange={(e) => setLastOrganization(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942]"
              />
              {errors.lastOrganization && (
                <p className="mt-1 text-xs text-rose-700">{errors.lastOrganization}</p>
              )}
            </div>

            <div>
              <label htmlFor="j-date" className="block text-xs font-bold text-[#0F2942]">
                Preferred Joining Date*
              </label>
              <input
                id="j-date"
                type="date"
                value={joiningDate}
                onChange={(e) => setJoiningDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942]"
              />
              {errors.joiningDate && (
                <p className="mt-1 text-xs text-rose-700">{errors.joiningDate}</p>
              )}
            </div>
          </div>

          <div>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#7DD3FC] bg-[#F8FBFF] px-4 py-3.5 text-xs font-semibold text-[#0369A1] hover:border-[#0284C7]">
              <UploadCloud className="h-4 w-4 text-[#0284C7]" />
              <span>
                {resumeName
                  ? `Resume Selected: ${resumeName}`
                  : "Upload Resume / CV (.pdf, .doc, .docx)"}
              </span>
              <input
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(e) => setResumeName(e.target.files?.[0]?.name ?? "")}
                className="sr-only"
              />
            </label>
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#47637E]">
            <input
              type="checkbox"
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#BAE6FD] text-[#0284C7]"
            />
            <span>
              I consent to background and KYC verification under Time Matter Digital
              Finance Pvt. Ltd.{" "}
              <Link href="/privacy-policy" className="font-semibold text-[#0284C7] underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.consentAccepted && (
            <p className="text-xs text-rose-700">{errors.consentAccepted}</p>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#0369A1]"
          >
            <span>Submit Onboarding Form</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
