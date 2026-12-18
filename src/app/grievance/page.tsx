import Link from "next/link";
import { COMPANY_INFO } from "@/lib/seed-data";

export default function GrievancePage() {
  return (
    <div className="bg-gradient-to-b from-[#F0F7FF] to-white px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-4xl rounded-2xl border border-[#DCEBFA] bg-white p-8 shadow-xs sm:p-12">
        <span className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
          Customer Support & Escalation
        </span>
        <h1 className="mt-2.5 text-3xl font-bold text-[#0F2942]">
          Grievance Redressal Officer
        </h1>

        <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#33516E]">
          <p>
            For any loan processing concern, fee clarification, or KYC escalation,
            contact our Mumbai Grievance Desk with your Application Reference ID (e.g.{" "}
            <strong>TMDF-2026-XXXX</strong>).
          </p>
          <div className="space-y-2 rounded-xl border border-[#BAE6FD] bg-[#F0F7FF] p-5 text-xs">
            <p>
              <strong>Company:</strong> {COMPANY_INFO.brandName}
            </p>
            <p>
              <strong>Helpline:</strong>{" "}
              <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="font-semibold text-[#0284C7] underline">
                {COMPANY_INFO.phoneDisplay}
              </a>
            </p>
            <p>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${COMPANY_INFO.email}`} className="font-semibold text-[#0284C7] underline">
                {COMPANY_INFO.email}
              </a>
            </p>
            <p>
              <strong>Office:</strong> {COMPANY_INFO.address}
            </p>
          </div>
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
