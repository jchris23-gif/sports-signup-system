import type { LeadStatus } from "@/lib/types";

const statusStyles: Record<LeadStatus, string> = {
  New: "bg-sun/20 text-amber-800",
  Contacted: "bg-ocean/15 text-ocean",
  Booked: "bg-turf/15 text-turf",
  Paid: "bg-emerald-600/15 text-emerald-700",
  Lost: "bg-slate-200 text-slate-600"
};

export function StatusBadge({ status }: { status: LeadStatus }) {
  return (
    <span className={`inline-flex rounded-md px-2.5 py-1 text-xs font-bold ${statusStyles[status]}`}>
      {status}
    </span>
  );
}
