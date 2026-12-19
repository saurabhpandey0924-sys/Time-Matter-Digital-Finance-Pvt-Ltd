import type { ApplicationSource, ApplicationStatus } from "@/lib/types";

const STATUS_STYLES: Record<
  ApplicationStatus,
  { label: string; dotColor: string; className: string }
> = {
  submitted: {
    label: "Submitted",
    dotColor: "bg-[#64748B]",
    className: "border-[#111827]/[0.1] bg-[#F4F5F7] text-[#374151]",
  },
  kyc_verified: {
    label: "KYC Verified",
    dotColor: "bg-[#24427A]",
    className: "border-[#24427A]/20 bg-[#EEF2F7] text-[#1B325E]",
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
    dotColor: "bg-[#1B325E]",
    className: "border-[#1B325E]/25 bg-[#E8EEF6]/70 text-[#111827]",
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
      <span className="inline-flex items-center rounded-md border border-[#24427A]/20 bg-[#EEF2F7] px-2 py-0.5 text-[11px] font-medium text-[#1B325E]">
        Online apply
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-md border border-[#111827]/[0.1] bg-[#F4F5F7] px-2 py-0.5 text-[11px] font-medium text-[#374151]">
      Agent entry
    </span>
  );
}
