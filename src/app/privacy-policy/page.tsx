import Link from "next/link";
import { COMPANY_INFO } from "@/lib/seed-data";

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-gradient-to-b from-[#F0F7FF] to-white px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-4xl rounded-2xl border border-[#DCEBFA] bg-white p-8 shadow-xs sm:p-12">
        <span className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
          Compliance & Data Governance
        </span>
        <h1 className="mt-2.5 text-3xl font-bold text-[#0F2942]">
          Privacy & KYC Data Protection Policy
        </h1>
        <p className="mt-2 text-xs text-[#47637E]">
          Effective: December 2026 • {COMPANY_INFO.brandName}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#33516E]">
          <section>
            <h2 className="text-base font-bold text-[#0F2942]">
              1. Purpose of KYC & Income Collection
            </h2>
            <p className="mt-1.5">
              We collect applicant contact details, PAN, masked Aadhaar identifiers,
              and salary receipts solely to evaluate loan applicability, verify
              identity, prevent fraud, and assign your case to an authorized credit
              agent.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-[#0F2942]">
              2. Aadhaar Masking & Vault Security
            </h2>
            <p className="mt-1.5">
              All Aadhaar numbers are validated using the UIDAI Verhoeff checksum
              and masked (XXXX-XXXX-1234) across customer, agent, and admin
              interfaces. Employee document downloads are audited with user identity
              and timestamp.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-[#0F2942]">
              3. Contact Data Protection Officer
            </h2>
            <p className="mt-1.5">
              Write to{" "}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-semibold text-[#0284C7] underline"
              >
                {COMPANY_INFO.email}
              </a>{" "}
              for deletion or correction of KYC documents.
            </p>
          </section>
        </div>

        <div className="mt-10 border-t border-[#E6F1FD] pt-6">
          <Link href="/" className="text-sm font-bold text-[#0284C7] hover:underline">
            ← Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
