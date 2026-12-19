import Link from "next/link";
import { COMPANY_INFO } from "@/lib/seed-data";

export default function GrievancePage() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F5F8FC] px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-3xl rounded-2xl border border-[#0F2942]/[0.08] bg-white p-7 shadow-[0_1px_2px_rgba(15,41,66,0.04)] sm:p-10">
        <p className="text-[13px] font-medium text-[#0284C7]">
          Customer support & escalation
        </p>
        <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-[#0F2942]">
          Grievance redressal officer
        </h1>

        <div className="mt-8 space-y-5 text-[14px] leading-relaxed text-[#334E68]">
          <p>
            For any loan processing concern, fee clarification, or KYC escalation,
            contact our Mumbai Grievance Desk with your Application Reference ID (e.g.{" "}
            <strong className="font-mono font-medium text-[#0F2942]">
              TMDF-2026-4102
            </strong>
            ).
          </p>
          <div className="space-y-2.5 rounded-xl border border-[#0F2942]/[0.08] bg-[#FAFBFD] p-5 text-[13px]">
            <p>
              <strong className="font-medium text-[#0F2942]">Company:</strong>{" "}
              {COMPANY_INFO.brandName}
            </p>
            <p>
              <strong className="font-medium text-[#0F2942]">Helpline:</strong>{" "}
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="font-medium text-[#0284C7] underline tabular-nums"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </p>
            <p>
              <strong className="font-medium text-[#0F2942]">Email:</strong>{" "}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-medium text-[#0284C7] underline"
              >
                {COMPANY_INFO.email}
              </a>
            </p>
            <p>
              <strong className="font-medium text-[#0F2942]">Office:</strong>{" "}
              {COMPANY_INFO.address}
            </p>
          </div>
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
