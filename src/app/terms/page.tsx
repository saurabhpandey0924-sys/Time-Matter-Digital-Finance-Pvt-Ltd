import Link from "next/link";
import { COMPANY_INFO } from "@/lib/seed-data";

export default function TermsPage() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F7F8FA] px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-3xl rounded-2xl border border-[#111827]/[0.08] bg-white p-7 shadow-[0_1px_2px_rgba(17,24,39,0.04)] sm:p-10">
        <p className="text-[13px] font-medium text-[#24427A]">
          Key Fact Statement (KFS) & Platform Terms
        </p>
        <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-[#111827]">
          Terms & conditions
        </h1>
        <p className="mt-2 text-[13px] text-[#64748B]">
          {COMPANY_INFO.brandName} • {COMPANY_INFO.address}
        </p>

        <div className="mt-8 space-y-6 text-[14px] leading-relaxed text-[#374151]">
          <section>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              1. Indicative Smart EMI & Eligibility Estimates
            </h2>
            <p className="mt-1.5">
              Outputs shown in the Smart EMI & Loan Applicability calculator reflect
              indicative reducing-balance estimates computed from declared monthly net
              income, existing EMIs, vertical FOIR caps (50%–60%), and KYC readiness.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              2. Pre-Sanction Key Fact Statement (KFS) & APR Transparency
            </h2>
            <p className="mt-1.5">
              Final interest rate (APR), processing fee, foreclosure/part-prepayment
              schedule, penal charges (if any), and tenure terms are furnished in a
              standardized Key Fact Statement prior to loan agreement execution and
              disbursal.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              3. Accuracy of Applicant KYC & Income Documents
            </h2>
            <p className="mt-1.5">
              Applicants and desk agents affirm that submitted PAN, Aadhaar identifiers,
              bank statements, and salary receipts are authentic and belong to the named
              borrower.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              4. Zero Upfront Fee Policy
            </h2>
            <p className="mt-1.5">
              {COMPANY_INFO.brandName} advisors do not solicit unbilled cash payments or
              personal transfers to confirm eligibility. All applicable charges are
              disclosed in official sanction documentation.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              5. Governing Law & Grievance Jurisdiction
            </h2>
            <p className="mt-1.5">
              All platform usage and digital origination terms are governed by the laws
              of India, subject to Mumbai jurisdiction. For escalations, visit our{" "}
              <Link href="/grievance" className="font-medium text-[#24427A] underline">
                Grievance Redressal Matrix
              </Link>
              .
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
