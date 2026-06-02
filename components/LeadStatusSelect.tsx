"use client";

import { useTransition } from "react";
import { leadStatuses, type LeadStatus } from "@/lib/types";

type LeadStatusSelectProps = {
  leadId: string;
  status: LeadStatus;
  updateStatus: (leadId: string, status: LeadStatus) => Promise<void>;
};

export function LeadStatusSelect({ leadId, status, updateStatus }: LeadStatusSelectProps) {
  const [pending, startTransition] = useTransition();

  return (
    <select
      className="input min-w-32 py-2"
      defaultValue={status}
      disabled={pending}
      aria-label="Update lead status"
      onChange={(event) => {
        const nextStatus = event.target.value as LeadStatus;
        startTransition(() => {
          void updateStatus(leadId, nextStatus);
        });
      }}
    >
      {leadStatuses.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
