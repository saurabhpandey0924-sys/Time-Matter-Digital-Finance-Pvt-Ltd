import Link from "next/link";
import { COMPANY_INFO } from "@/lib/seed-data";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F7F8FA] px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-3xl rounded-2xl border border-[#111827]/[0.08] bg-white p-7 shadow-[0_1px_2px_rgba(17,24,39,0.04)] sm:p-10">
        <p className="text-[13px] font-medium text-[#24427A]">
          Compliance & data governance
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
              1. Purpose of KYC & income collection
            </h2>
            <p className="mt-1.5">
              We collect applicant contact details, PAN, masked Aadhaar identifiers,
              and salary receipts solely to evaluate loan applicability, verify
              identity, prevent fraud, and assign your case to an authorized credit
              agent.
            </p>
          </section>
          <section>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              2. Aadhaar masking & vault security
            </h2>
            <p className="mt-1.5">
              All Aadhaar numbers are validated using the UIDAI Verhoeff checksum
              and masked (XXXX-XXXX-1234) across customer, agent, and admin
              interfaces. Employee document downloads are audited with user identity
              and timestamp.
            </p>
          </section>
          <section>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              3. Contact Data Protection Officer
            </h2>
            <p className="mt-1.5">
              Write to{" "}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-medium text-[#24427A] underline"
              >
                {COMPANY_INFO.email}
              </a>{" "}
              for deletion or correction of KYC documents.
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
