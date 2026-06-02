export const leadStatuses = ["New", "Contacted", "Booked", "Paid", "Lost"] as const;

export type LeadStatus = (typeof leadStatuses)[number];

export type Lead = {
  id: string;
  created_at: string;
  parent_first_name: string;
  parent_last_name: string;
  parent_email: string;
  parent_phone: string;
  athlete_name: string;
  athlete_age: number;
  athlete_position: string | null;
  current_team: string | null;
  training_goal: string;
  interested_in: string;
  preferred_days: string | null;
  message: string | null;
  status: LeadStatus;
  notes: string | null;
};

export type LeadInsert = Omit<Lead, "id" | "created_at" | "status" | "notes"> & {
  status?: LeadStatus;
  notes?: string | null;
};

export type BusinessSettings = {
  id: string;
  business_name: string;
  coach_name: string;
  location: string;
  booking_link: string;
  payment_link: string;
  phone: string;
  email: string;
  instagram: string;
  updated_at: string;
};

export type BusinessSettingsInput = Omit<BusinessSettings, "id" | "updated_at">;
