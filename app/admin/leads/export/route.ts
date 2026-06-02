import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { leadsToCsv } from "@/lib/csv";
import { getLeads } from "@/lib/leads";

export async function GET() {
  await requireAdmin();
  const leads = await getLeads();
  const csv = leadsToCsv(leads);

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="sports-signup-leads.csv"`
    }
  });
}
