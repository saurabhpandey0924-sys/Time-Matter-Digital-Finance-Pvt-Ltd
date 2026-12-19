import Link from "next/link";
import { COMPANY_INFO } from "@/lib/seed-data";

export default function TermsPage() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F7F8FA] px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-3xl rounded-2xl border border-[#111827]/[0.08] bg-white p-7 shadow-[0_1px_2px_rgba(17,24,39,0.04)] sm:p-10">
        <p className="text-[13px] font-medium text-[#24427A]">Platform terms</p>
        <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-[#111827]">
          Terms & conditions
        </h1>
        <p className="mt-2 text-[13px] text-[#64748B]">
          {COMPANY_INFO.brandName} • {COMPANY_INFO.address}
        </p>

        <div className="mt-8 space-y-6 text-[14px] leading-relaxed text-[#374151]">
          <section>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              1. Indicative Smart EMI & eligibility
            </h2>
            <p className="mt-1.5">
              Outputs shown in the Smart EMI & Loan Applicability calculator are
              indicative estimates derived from declared income, existing EMIs,
              FOIR caps, and KYC readiness. Final sanction terms depend on formal
              underwriting and partner verification.
            </p>
          </section>
          <section>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              2. Accuracy of submitted documents
            </h2>
            <p className="mt-1.5">
              Applicants and desk agents affirm that submitted PAN, Aadhaar, and
              salary receipts are genuine and belong to the named borrower.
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
