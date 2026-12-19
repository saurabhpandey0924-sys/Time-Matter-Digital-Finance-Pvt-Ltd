import type { ApplicationSource, ApplicationStatus } from "@/lib/types";

const STATUS_STYLES: Record<
  ApplicationStatus,
  { label: string; dotColor: string; className: string }
> = {
  submitted: {
    label: "Submitted",
    dotColor: "bg-[#5C738A]",
    className: "border-[#0F2942]/[0.1] bg-[#F6F8FA] text-[#334E68]",
  },
  kyc_verified: {
    label: "KYC Verified",
    dotColor: "bg-[#0284C7]",
    className: "border-[#0284C7]/20 bg-[#EEF6FC] text-[#0369A1]",
  },
  under_review: {
    label: "Under Review",
    dotColor: "bg-[#D97706]",
    className: "border-[#D97706]/25 bg-[#FFFBEB] text-[#92400E]",
  },
  sanctioned: {
    label: "Sanctioned",
    dotColor: "bg-[#16A34A]",
    className: "border-[#16A34A]/20 bg-[#F0FDF4] text-[#166534]",
  },
  disbursed: {
    label: "Disbursed",
    dotColor: "bg-[#0369A1]",
    className: "border-[#0369A1]/25 bg-[#E0F2FE]/70 text-[#0F2942]",
  },
  rejected: {
    label: "Declined",
    dotColor: "bg-[#DC2626]",
    className: "border-[#DC2626]/20 bg-[#FEF2F2] text-[#991B1B]",
  },
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  const cfg = STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-[12px] font-medium ${cfg.className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dotColor}`} aria-hidden="true" />
      <span>{cfg.label}</span>
    </span>
  );
}

export function SourceBadge({ source }: { source: ApplicationSource }) {
  if (source === "online") {
    return (
      <span className="inline-flex items-center rounded-md border border-[#0284C7]/20 bg-[#EEF6FC] px-2 py-0.5 text-[11px] font-medium text-[#0369A1]">
        Online apply
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-md border border-[#0F2942]/[0.1] bg-[#F6F8FA] px-2 py-0.5 text-[11px] font-medium text-[#334E68]">
      Agent entry
    </span>
  );
}
