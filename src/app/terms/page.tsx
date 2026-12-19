import Link from "next/link";
import { COMPANY_INFO } from "@/lib/seed-data";

export default function TermsPage() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F5F8FC] px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-3xl rounded-2xl border border-[#0F2942]/[0.08] bg-white p-7 shadow-[0_1px_2px_rgba(15,41,66,0.04)] sm:p-10">
        <p className="text-[13px] font-medium text-[#0284C7]">Platform terms</p>
        <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-[#0F2942]">
          Terms & conditions
        </h1>
        <p className="mt-2 text-[13px] text-[#5C738A]">
          {COMPANY_INFO.brandName} • {COMPANY_INFO.address}
        </p>

        <div className="mt-8 space-y-6 text-[14px] leading-relaxed text-[#334E68]">
          <section>
            <h2 className="text-[16px] font-semibold text-[#0F2942]">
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
            <h2 className="text-[16px] font-semibold text-[#0F2942]">
              2. Accuracy of submitted documents
            </h2>
            <p className="mt-1.5">
              Applicants and desk agents affirm that submitted PAN, Aadhaar, and
              salary receipts are genuine and belong to the named borrower.
            </p>
          </section>
        </div>

        <div className="mt-8 border-t border-[#0F2942]/[0.08] pt-6">
          <Link href="/" className="text-[14px] font-medium text-[#0284C7] hover:underline">
            Return to home
          </Link>
        </div>
      </div>
    </div>
  );
}
