import type { Lead } from "@/lib/types";

function escapeCsv(value: string | number | null) {
  const text = value === null ? "" : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

export function leadsToCsv(leads: Lead[]) {
  const headers = [
    "created_at",
    "parent_name",
    "athlete_name",
    "athlete_age",
    "interested_in",
    "status",
    "parent_email",
    "parent_phone",
    "training_goal",
    "preferred_days"
  ];

  const rows = leads.map((lead) => [
    lead.created_at,
    `${lead.parent_first_name} ${lead.parent_last_name}`,
    lead.athlete_name,
    lead.athlete_age,
    lead.interested_in,
    lead.status,
    lead.parent_email,
    lead.parent_phone,
    lead.training_goal,
    lead.preferred_days
  ]);

  return [headers, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n");
}
