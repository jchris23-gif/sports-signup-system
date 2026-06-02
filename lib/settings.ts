import { defaultSettings } from "@/lib/demoContent";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";
import type { BusinessSettings, BusinessSettingsInput } from "@/lib/types";

export const settingsSingletonId = "00000000-0000-0000-0000-000000000001";

export async function getBusinessSettings(): Promise<BusinessSettings> {
  if (!isSupabaseConfigured()) {
    return {
      ...defaultSettings,
      id: settingsSingletonId,
      updated_at: new Date().toISOString()
    };
  }

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("business_settings")
    .select("*")
    .eq("id", settingsSingletonId)
    .maybeSingle();

  if (error) {
    console.warn("Unable to load business settings, falling back to defaults:", error.message);
  }

  return (
    data ?? {
      ...defaultSettings,
      id: settingsSingletonId,
      updated_at: new Date().toISOString()
    }
  );
}

export async function saveBusinessSettings(input: BusinessSettingsInput) {
  const supabase = getSupabaseServerClient();
  return supabase.from("business_settings").upsert({
    id: settingsSingletonId,
    ...input,
    updated_at: new Date().toISOString()
  });
}
