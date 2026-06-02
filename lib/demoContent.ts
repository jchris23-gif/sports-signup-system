import type { BusinessSettingsInput } from "@/lib/types";
import { templateConfig } from "@/lib/templateConfig";

export const defaultSettings: BusinessSettingsInput = {
  business_name: templateConfig.businessName,
  coach_name: templateConfig.coachName,
  location: templateConfig.location,
  booking_link: templateConfig.bookingLink,
  payment_link: templateConfig.paymentLink,
  phone: templateConfig.phone,
  email: templateConfig.email,
  instagram: templateConfig.instagram
};

export const programs = templateConfig.programs;
export const testimonials = templateConfig.testimonials;
export const faqs = templateConfig.faqs;
