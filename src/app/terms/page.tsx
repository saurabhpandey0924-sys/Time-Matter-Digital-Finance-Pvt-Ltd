import Link from "next/link";
import { COMPANY_INFO } from "@/lib/seed-data";

export default function TermsPage() {
  return (
    <div className="bg-gradient-to-b from-[#F0F7FF] to-white px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-4xl rounded-2xl border border-[#DCEBFA] bg-white p-8 shadow-xs sm:p-12">
        <span className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
          Platform Terms
        </span>
        <h1 className="mt-2.5 text-3xl font-bold text-[#0F2942]">
          Terms & Conditions
        </h1>
        <p className="mt-2 text-xs text-[#47637E]">
          {COMPANY_INFO.brandName} • {COMPANY_INFO.address}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#33516E]">
          <section>
            <h2 className="text-base font-bold text-[#0F2942]">
              1. Indicative Smart EMI & Eligibility
            </h2>
            <p className="mt-1.5">
              Outputs shown in the Smart EMI & Loan Applicability calculator are
              indicative estimates derived from declared income, existing EMIs,
              FOIR caps, and KYC readiness. Final sanction terms depend on formal
              underwriting and partner verification.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-[#0F2942]">
              2. Accuracy of Submitted Documents
            </h2>
            <p className="mt-1.5">
              Applicants and desk agents affirm that submitted PAN, Aadhaar, and
              salary receipts are genuine and belong to the named borrower.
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
