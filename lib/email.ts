import { Resend } from "resend";
import type { BusinessSettings, LeadInsert } from "@/lib/types";

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey || !process.env.BUSINESS_NOTIFICATION_EMAIL) {
    console.warn("Email env vars are missing. Lead was saved, but emails were skipped.");
    return null;
  }

  return new Resend(apiKey);
}

export async function sendLeadEmails(lead: LeadInsert, settings: BusinessSettings) {
  const resend = getResendClient();
  const from = `${settings.business_name} <onboarding@resend.dev>`;
  const ownerEmail = process.env.BUSINESS_NOTIFICATION_EMAIL;

  if (!resend || !ownerEmail) {
    return;
  }

  const parentName = `${lead.parent_first_name} ${lead.parent_last_name}`;

  await Promise.all([
    resend.emails.send({
      from,
      to: lead.parent_email,
      subject: "We received your training inquiry",
      text: `Thanks for reaching out about training for ${lead.athlete_name}. We received your information and will follow up shortly. You can also book an evaluation here: ${settings.booking_link}.`
    }),
    resend.emails.send({
      from,
      to: ownerEmail,
      subject: `New training lead: ${lead.athlete_name}`,
      text: [
        `Parent: ${parentName}`,
        `Athlete: ${lead.athlete_name}`,
        `Age: ${lead.athlete_age}`,
        `Interested in: ${lead.interested_in}`,
        `Phone: ${lead.parent_phone}`,
        `Email: ${lead.parent_email}`,
        `Training goal: ${lead.training_goal}`
      ].join("\n")
    })
  ]);
}
