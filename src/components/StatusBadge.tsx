import type { ApplicationSource, ApplicationStatus } from "@/lib/types";

const STATUS_STYLES: Record<
  ApplicationStatus,
  { label: string; className: string }
> = {
  submitted: {
    label: "Submitted",
    className: "bg-[#F0F7FF] text-[#0369A1] border-[#BAE6FD]",
  },
  kyc_verified: {
    label: "KYC Verified",
    className: "bg-[#E0F2FE] text-[#0C4A6E] border-[#7DD3FC]",
  },
  under_review: {
    label: "Under Review",
    className: "bg-[#FEF9C3] text-[#854D0E] border-[#FDE047]",
  },
  sanctioned: {
    label: "Sanctioned",
    className: "bg-[#DCFCE7] text-[#166534] border-[#86EFAC]",
  },
  disbursed: {
    label: "Disbursed",
    className: "bg-[#0284C7] text-white border-[#0284C7]",
  },
  rejected: {
    label: "Declined",
    className: "bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]",
  },
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  const cfg = STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${cfg.className}`}
    >
      {cfg.label}
    </span>
  );
}

export function SourceBadge({ source }: { source: ApplicationSource }) {
  if (source === "online") {
    return (
      <span className="inline-flex items-center rounded-md bg-[#E0F2FE] px-2.5 py-0.5 text-[11px] font-semibold text-[#0369A1] ring-1 ring-inset ring-[#0284C7]/20">
        Online Apply
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-md bg-[#F0F9FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F2942] ring-1 ring-inset ring-[#0284C7]/25">
      Agent Entry
    </span>
  );
}
