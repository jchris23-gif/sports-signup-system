"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { clearAdminSession, setAdminSession } from "@/lib/auth";
import { saveBusinessSettings } from "@/lib/settings";
import { updateLeadNotesAndStatus, updateLeadStatus } from "@/lib/leads";
import { leadStatuses, type BusinessSettingsInput, type LeadStatus } from "@/lib/types";

function requireValidStatus(value: FormDataEntryValue | string | null): LeadStatus {
  const status = String(value ?? "");

  if (!leadStatuses.includes(status as LeadStatus)) {
    throw new Error("Invalid status.");
  }

  return status as LeadStatus;
}

export async function loginAdmin(formData: FormData) {
  const expectedPassword = process.env.ADMIN_PASSWORD;
  const password = String(formData.get("password") ?? "");

  if (!expectedPassword) {
    throw new Error("ADMIN_PASSWORD is not configured.");
  }

  if (password !== expectedPassword) {
    throw new Error("Incorrect admin password.");
  }

  await setAdminSession();
  redirect("/admin");
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect("/admin/login");
}

export async function setLeadStatus(leadId: string, status: LeadStatus) {
  await updateLeadStatus(leadId, status);
  revalidatePath("/admin");
  revalidatePath("/admin/leads");
  revalidatePath(`/admin/leads/${leadId}`);
}

export async function saveLeadDetails(formData: FormData) {
  const leadId = String(formData.get("leadId") ?? "");
  const status = requireValidStatus(formData.get("status"));
  const notes = String(formData.get("notes") ?? "");

  if (!leadId) {
    throw new Error("Missing lead id.");
  }

  await updateLeadNotesAndStatus(leadId, notes, status);
  revalidatePath("/admin/leads");
  revalidatePath(`/admin/leads/${leadId}`);
}

export async function saveSettings(formData: FormData) {
  const input: BusinessSettingsInput = {
    business_name: String(formData.get("businessName") ?? "").trim(),
    coach_name: String(formData.get("coachName") ?? "").trim(),
    location: String(formData.get("location") ?? "").trim(),
    booking_link: String(formData.get("bookingLink") ?? "").trim(),
    payment_link: String(formData.get("paymentLink") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    instagram: String(formData.get("instagram") ?? "").trim()
  };

  if (Object.values(input).some((value) => !value)) {
    throw new Error("All settings fields are required.");
  }

  await saveBusinessSettings(input);
  revalidatePath("/");
  revalidatePath("/admin/settings");
}
