import Link from "next/link";
import { ArrowRight, BarChart3, DollarSign, Target, Users } from "lucide-react";
import { AdminNav } from "@/components/AdminNav";
import { requireAdmin } from "@/lib/auth";
import { getLeadMetrics, getLeads } from "@/lib/leads";

const metricIcons = {
  total: Users,
  newLeads: Target,
  booked: BarChart3,
  paid: DollarSign
};

export default async function AdminDashboardPage() {
  await requireAdmin();
  const leads = await getLeads();
  const metrics = getLeadMetrics(leads);
  const cards = [
    { label: "Total leads", value: metrics.total, icon: metricIcons.total },
    { label: "New leads", value: metrics.newLeads, icon: metricIcons.newLeads },
    { label: "Booked leads", value: metrics.booked, icon: metricIcons.booked },
    { label: "Paid leads", value: metrics.paid, icon: metricIcons.paid }
  ];

  return (
    <main>
      <AdminNav />
      <section className="container-page py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker">Admin</p>
            <h1 className="mt-3 text-4xl font-black text-ink">Dashboard</h1>
          </div>
          <Link className="btn-primary" href="/admin/leads">
            View Leads
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.label} className="rounded-md border border-line bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold uppercase tracking-[0.14em] text-slate-500">{card.label}</p>
                  <Icon size={19} className="text-turf" aria-hidden="true" />
                </div>
                <p className="mt-4 text-4xl font-black text-ink">{card.value}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-4 rounded-md border border-line bg-white p-5 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-slate-500">Conversion rate placeholder</p>
          <p className="mt-3 text-4xl font-black text-ink">{metrics.conversionRate}%</p>
          <p className="mt-2 text-slate-600">Calculated as booked plus paid leads divided by total leads.</p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link className="rounded-md border border-line bg-white p-5 font-bold shadow-sm hover:border-turf" href="/admin/leads">
            Leads
          </Link>
          <Link className="rounded-md border border-line bg-white p-5 font-bold shadow-sm hover:border-turf" href="/admin/settings">
            Settings
          </Link>
        </div>
      </section>
    </main>
  );
}
