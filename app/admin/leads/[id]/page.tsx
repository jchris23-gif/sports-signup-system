import Link from "next/link";
import { Mail, MessageSquare, Phone } from "lucide-react";
import { AdminNav } from "@/components/AdminNav";
import { SubmitButton } from "@/components/SubmitButton";
import { saveLeadDetails } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth";
import { getLead } from "@/lib/leads";
import { leadStatuses } from "@/lib/types";

type LeadDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function LeadDetailsPage({ params }: LeadDetailsPageProps) {
  await requireAdmin();
  const { id } = await params;
  const lead = await getLead(id);

  if (!lead) {
    return (
      <main>
        <AdminNav />
        <section className="container-page py-10">
          <h1 className="text-3xl font-black">Lead not found</h1>
          <Link className="btn-secondary mt-5" href="/admin/leads">
            Back to leads
          </Link>
        </section>
      </main>
    );
  }

  const parentName = `${lead.parent_first_name} ${lead.parent_last_name}`;

  return (
    <main>
      <AdminNav />
      <section className="container-page py-10">
        <p className="section-kicker">Lead details</p>
        <h1 className="mt-3 text-4xl font-black text-ink">{lead.athlete_name}</h1>
        <p className="mt-2 text-slate-600">Parent: {parentName}</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.75fr]">
          <div className="rounded-md border border-line bg-white p-6 shadow-sm">
            <h2 className="text-xl font-black">Inquiry</h2>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                ["Created", new Date(lead.created_at).toLocaleString()],
                ["Parent email", lead.parent_email],
                ["Parent phone", lead.parent_phone],
                ["Athlete age", lead.athlete_age],
                ["Position", lead.athlete_position ?? "Not provided"],
                ["Current team", lead.current_team ?? "Not provided"],
                ["Interested in", lead.interested_in],
                ["Preferred days", lead.preferred_days ?? "Not provided"],
                ["Training goal", lead.training_goal],
                ["Message", lead.message ?? "Not provided"]
              ].map(([label, value]) => (
                <div key={String(label)} className="rounded-md bg-field p-4">
                  <dt className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{label}</dt>
                  <dd className="mt-1 font-semibold text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid gap-6">
            <div className="rounded-md border border-line bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black">Parent actions</h2>
              <div className="mt-5 grid gap-3">
                <a className="btn-secondary justify-start" href={`mailto:${lead.parent_email}`}>
                  <Mail size={17} aria-hidden="true" />
                  Email parent
                </a>
                <a className="btn-secondary justify-start" href={`tel:${lead.parent_phone}`}>
                  <Phone size={17} aria-hidden="true" />
                  Call parent
                </a>
                <a className="btn-secondary justify-start" href={`sms:${lead.parent_phone}`}>
                  <MessageSquare size={17} aria-hidden="true" />
                  Text parent
                </a>
              </div>
            </div>

            <form action={saveLeadDetails} className="rounded-md border border-line bg-white p-6 shadow-sm">
              <input type="hidden" name="leadId" value={lead.id} />
              <h2 className="text-xl font-black">Update lead</h2>
              <label className="mt-5 grid gap-2">
                <span className="label">Status</span>
                <select className="input" name="status" defaultValue={lead.status}>
                  {leadStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>
              <label className="mt-5 grid gap-2">
                <span className="label">Notes</span>
                <textarea className="input min-h-40 resize-y" name="notes" defaultValue={lead.notes ?? ""} />
              </label>
              <div className="mt-5">
                <SubmitButton label="Save Notes" />
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
