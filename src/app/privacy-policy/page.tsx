import Link from "next/link";
import { COMPANY_INFO } from "@/lib/seed-data";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F7F8FA] px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-3xl rounded-2xl border border-[#111827]/[0.08] bg-white p-7 shadow-[0_1px_2px_rgba(17,24,39,0.04)] sm:p-10">
        <p className="text-[13px] font-medium text-[#24427A]">
          DPDP Act 2023 & KYC Data Governance
        </p>
        <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-[#111827]">
          Privacy & KYC data protection policy
        </h1>
        <p className="mt-2 text-[13px] text-[#64748B]">
          Effective: December 2026 • {COMPANY_INFO.brandName}
        </p>

        <div className="mt-8 space-y-6 text-[14px] leading-relaxed text-[#374151]">
          <section>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              1. Purpose & Explicit Consent (DPDP Act 2023)
            </h2>
            <p className="mt-1.5">
              We collect applicant contact details, PAN, masked Aadhaar identifiers,
              and salary receipts strictly upon explicit borrower consent to evaluate
              credit applicability, prevent identity fraud, and assign applications to
              an authorized credit advisor.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              2. Aadhaar Verhoeff Validation & Permanent Masking
            </h2>
            <p className="mt-1.5">
              Aadhaar numbers are validated via UIDAI Verhoeff checksum and masked as{" "}
              <span className="font-mono text-[#111827]">XXXX-XXXX-1234</span> across
              Customer, Agent Desk, and Admin interfaces. Full unmasked Aadhaar digits
              are never stored inside public browser logs or downloadable dossiers.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              3. Salary Receipt Vault & Employee Audit Logging
            </h2>
            <p className="mt-1.5">
              Uploaded salary slips and bank statements are used exclusively for FOIR
              underwriting. Every document download by a branch employee or credit
              advisor records an internal audit log entry containing actor identity,
              application reference, and timestamp.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              4. Soft Eligibility Checks vs Credit Bureau Pulls
            </h2>
            <p className="mt-1.5">
              Using the website Smart EMI & KYC Eligibility Calculator runs client-side
              FOIR estimation only and does not trigger any CIBIL or bureau inquiry.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              5. Data Principal Rights & Erasure Requests
            </h2>
            <p className="mt-1.5">
              To inspect, update, or request deletion of uploaded KYC records, email{" "}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-medium text-[#24427A] underline"
              >
                {COMPANY_INFO.email}
              </a>{" "}
              or contact {COMPANY_INFO.phoneDisplay} ({COMPANY_INFO.address}).
            </p>
          </section>
        </div>

        <div className="mt-8 border-t border-[#111827]/[0.08] pt-6">
          <Link href="/" className="text-[14px] font-medium text-[#24427A] hover:underline">
            Return to home
          </Link>
        </div>
      </div>
    </div>
  );
}
