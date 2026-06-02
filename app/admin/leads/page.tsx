import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";
import { AdminNav } from "@/components/AdminNav";
import { LeadStatusSelect } from "@/components/LeadStatusSelect";
import { StatusBadge } from "@/components/StatusBadge";
import { setLeadStatus } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth";
import { getLeads } from "@/lib/leads";

export default async function AdminLeadsPage() {
  await requireAdmin();
  const leads = await getLeads();

  return (
    <main>
      <AdminNav />
      <section className="container-page py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker">Pipeline</p>
            <h1 className="mt-3 text-4xl font-black text-ink">Leads</h1>
          </div>
          <Link className="btn-secondary" href="/admin/leads/export" prefetch={false}>
            <Download size={17} aria-hidden="true" />
            Export CSV
          </Link>
        </div>

        <div className="mt-8 overflow-x-auto rounded-md border border-line bg-white shadow-sm">
          <table className="min-w-[980px] w-full text-left text-sm">
            <thead className="bg-field text-xs uppercase tracking-[0.12em] text-slate-600">
              <tr>
                <th className="px-4 py-3">Created</th>
                <th className="px-4 py-3">Parent</th>
                <th className="px-4 py-3">Athlete</th>
                <th className="px-4 py-3">Age</th>
                <th className="px-4 py-3">Interested in</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {leads.map((lead) => (
                <tr key={lead.id} className="align-top">
                  <td className="px-4 py-4 text-slate-600">{new Date(lead.created_at).toLocaleDateString()}</td>
                  <td className="px-4 py-4 font-semibold">{lead.parent_first_name} {lead.parent_last_name}</td>
                  <td className="px-4 py-4">{lead.athlete_name}</td>
                  <td className="px-4 py-4">{lead.athlete_age}</td>
                  <td className="px-4 py-4">{lead.interested_in}</td>
                  <td className="px-4 py-4">
                    <div className="grid gap-2">
                      <StatusBadge status={lead.status} />
                      <LeadStatusSelect leadId={lead.id} status={lead.status} updateStatus={setLeadStatus} />
                    </div>
                  </td>
                  <td className="px-4 py-4">{lead.parent_email}</td>
                  <td className="px-4 py-4">{lead.parent_phone}</td>
                  <td className="px-4 py-4">
                    <Link className="inline-flex items-center gap-1 font-bold text-turf hover:text-ink" href={`/admin/leads/${lead.id}`}>
                      Open
                      <ExternalLink size={14} aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
              {leads.length === 0 ? (
                <tr>
                  <td className="px-4 py-8 text-center text-slate-500" colSpan={9}>
                    No leads yet. Connect Supabase and submit the public signup form to populate this table.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
