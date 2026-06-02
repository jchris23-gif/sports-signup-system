import { unstable_noStore as noStore } from "next/cache";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";
import type { Lead, LeadStatus } from "@/lib/types";

export async function getLeads() {
  noStore();

  if (!isSupabaseConfigured()) {
    return [];
  }

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase.from("leads").select("*").order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Unable to fetch leads: ${error.message}`);
  }

  return (data ?? []) as Lead[];
}

export async function getLead(id: string) {
  noStore();

  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase.from("leads").select("*").eq("id", id).maybeSingle();

  if (error) {
    throw new Error(`Unable to fetch lead: ${error.message}`);
  }

  return data as Lead | null;
}

export async function updateLeadStatus(id: string, status: LeadStatus) {
  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from("leads").update({ status }).eq("id", id);

  if (error) {
    throw new Error(`Unable to update lead status: ${error.message}`);
  }
}

export async function updateLeadNotesAndStatus(id: string, notes: string, status: LeadStatus) {
  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from("leads").update({ notes, status }).eq("id", id);

  if (error) {
    throw new Error(`Unable to update lead: ${error.message}`);
  }
}

export function getLeadMetrics(leads: Lead[]) {
  const total = leads.length;
  const newLeads = leads.filter((lead) => lead.status === "New").length;
  const booked = leads.filter((lead) => lead.status === "Booked").length;
  const paid = leads.filter((lead) => lead.status === "Paid").length;
  const conversionRate = total === 0 ? 0 : Math.round(((booked + paid) / total) * 100);

  return { total, newLeads, booked, paid, conversionRate };
}
