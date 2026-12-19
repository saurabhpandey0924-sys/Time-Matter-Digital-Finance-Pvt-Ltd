import Link from "next/link";
import { COMPANY_INFO } from "@/lib/seed-data";

export default function GrievancePage() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#F7F8FA] px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-3xl rounded-2xl border border-[#111827]/[0.08] bg-white p-7 shadow-[0_1px_2px_rgba(17,24,39,0.04)] sm:p-10">
        <p className="text-[13px] font-medium text-[#24427A]">
          Customer support & RBI escalation matrix
        </p>
        <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-[#111827]">
          Grievance redressal & Fair Practices Code
        </h1>
        <p className="mt-2 text-[13px] text-[#64748B]">
          {COMPANY_INFO.brandName} • {COMPANY_INFO.workingHours}
        </p>

        <div className="mt-8 space-y-6 text-[14px] leading-relaxed text-[#374151]">
          <section>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              Level 1: Credit Advisory & Desk Resolution (Within 48 Hours)
            </h2>
            <p className="mt-1.5">
              For application updates, EMI breakdown questions, or KYC verification
              clarifications, contact our Mumbai Desk with your Application Reference ID
              (e.g.{" "}
              <strong className="font-mono font-medium text-[#111827]">
                TMDF-2026-4102
              </strong>
              ).
            </p>
            <div className="mt-3 space-y-2 rounded-xl border border-[#111827]/[0.08] bg-[#F8F9FB] p-4 text-[13px]">
              <p>
                <strong className="font-medium text-[#111827]">Helpline:</strong>{" "}
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="font-medium text-[#24427A] underline tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <strong className="font-medium text-[#111827]">Email:</strong>{" "}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-medium text-[#24427A] underline"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p>
                <strong className="font-medium text-[#111827]">Office:</strong>{" "}
                {COMPANY_INFO.address}
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              Level 2: Nodal Grievance Redressal Officer (7 – 15 Business Days)
            </h2>
            <p className="mt-1.5">
              If your concern remains unresolved beyond 5 business days at Level 1,
              escalate in writing to our Nodal Grievance Redressal Officer with your
              ticket reference.
            </p>
            <div className="mt-3 space-y-1.5 rounded-xl border border-[#111827]/[0.08] bg-[#F8F9FB] p-4 text-[13px]">
              <p>
                <strong className="font-medium text-[#111827]">
                  Designated Officer:
                </strong>{" "}
                [Designated Grievance Officer Name — update before live NBFC launch]
              </p>
              <p>
                <strong className="font-medium text-[#111827]">
                  Corporate Identity (CIN):
                </strong>{" "}
                [Company CIN / Lending Partner Registration No. — update before go-live]
              </p>
              <p>
                <strong className="font-medium text-[#111827]">Escalation SLA:</strong>{" "}
                Written acknowledgment within 48 hours; final resolution within 15 days.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-[#111827]">
              Level 3: RBI Integrated Ombudsman & Sachet Escalation
            </h2>
            <p className="mt-1.5">
              If a complaint is not resolved within 30 calendar days, borrowers may
              lodge a grievance under the Reserve Bank – Integrated Ombudsman Scheme via
              the official portal at{" "}
              <a
                href="https://cms.rbi.org.in"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[#24427A] underline"
              >
                cms.rbi.org.in
              </a>{" "}
              or{" "}
              <a
                href="https://sachet.rbi.org.in"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[#24427A] underline"
              >
                sachet.rbi.org.in
              </a>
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
