import { templateConfig } from "@/lib/templateConfig";

export const followupTemplates = [
  {
    name: "Instant confirmation",
    subject: "We received your training inquiry",
    body: "Thanks for reaching out about training for {{athleteName}}. We received your information and will follow up shortly. You can also book an evaluation here: {{bookingLink}}."
  },
  {
    name: "24-hour follow-up",
    subject: "Quick next step for {{athleteName}}",
    body: "Hi {{parentFirstName}}, I wanted to make sure you saw the evaluation link for {{athleteName}}. A short evaluation helps us recommend the right training plan: {{bookingLink}}."
  },
  {
    name: "3-day follow-up",
    subject: "Still interested in soccer training?",
    body: "Hi {{parentFirstName}}, just checking in on your training inquiry for {{athleteName}}. If improving confidence, touch, or game readiness is still a priority, I would be happy to help."
  },
  {
    name: "7-day follow-up",
    subject: "Final follow-up on training for {{athleteName}}",
    body: "Hi {{parentFirstName}}, I will close the loop for now. If you want to revisit training for {{athleteName}}, you can book an evaluation any time here: {{bookingLink}}."
  },
  {
    name: "Referral message",
    subject: "Know another player who could use training?",
    body: `If you know another family looking for private or small group ${templateConfig.sport.toLowerCase()} training in ${templateConfig.location}, feel free to send them this signup link: {{signupLink}}.`
  }
];
