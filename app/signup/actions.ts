"use server";

import { redirect } from "next/navigation";
import { getBusinessSettings } from "@/lib/settings";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";
import { sendLeadEmails } from "@/lib/email";
import type { LeadInsert } from "@/lib/types";

function requiredString(formData: FormData, key: string) {
  const value = String(formData.get(key) ?? "").trim();

  if (!value) {
    throw new Error(`${key} is required.`);
  }

  return value;
}

export async function submitLead(formData: FormData) {
  const athleteAge = Number(requiredString(formData, "athleteAge"));

  if (!Number.isInteger(athleteAge) || athleteAge < 3 || athleteAge > 21) {
    throw new Error("Athlete age must be a valid number.");
  }

  const lead: LeadInsert = {
    parent_first_name: requiredString(formData, "parentFirstName"),
    parent_last_name: requiredString(formData, "parentLastName"),
    parent_email: requiredString(formData, "parentEmail"),
    parent_phone: requiredString(formData, "parentPhone"),
    athlete_name: requiredString(formData, "athleteName"),
    athlete_age: athleteAge,
    athlete_position: String(formData.get("athletePosition") ?? "").trim() || null,
    current_team: String(formData.get("currentTeam") ?? "").trim() || null,
    training_goal: requiredString(formData, "trainingGoal"),
    interested_in: requiredString(formData, "interestedIn"),
    preferred_days: String(formData.get("preferredDays") ?? "").trim() || null,
    message: String(formData.get("message") ?? "").trim() || null
  };

  const settings = await getBusinessSettings();

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseServerClient();
    const { error } = await supabase.from("leads").insert(lead);

    if (error) {
      throw new Error(`Unable to save lead: ${error.message}`);
    }
  } else {
    console.warn("Supabase env vars are missing. Lead submission was not persisted.", lead);
  }

  await sendLeadEmails(lead, settings);
  redirect("/thank-you");
}
