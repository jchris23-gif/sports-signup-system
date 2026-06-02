import { AdminNav } from "@/components/AdminNav";
import { SubmitButton } from "@/components/SubmitButton";
import { saveSettings } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth";
import { getBusinessSettings } from "@/lib/settings";

export default async function AdminSettingsPage() {
  await requireAdmin();
  const settings = await getBusinessSettings();

  return (
    <main>
      <AdminNav />
      <section className="container-page py-10">
        <p className="section-kicker">Business profile</p>
        <h1 className="mt-3 text-4xl font-black text-ink">Settings</h1>
        <form action={saveSettings} className="mt-8 rounded-md border border-line bg-white p-6 shadow-sm">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="label">Business name</span>
              <input className="input" name="businessName" defaultValue={settings.business_name} required />
            </label>
            <label className="grid gap-2">
              <span className="label">Coach name</span>
              <input className="input" name="coachName" defaultValue={settings.coach_name} required />
            </label>
            <label className="grid gap-2">
              <span className="label">Location</span>
              <input className="input" name="location" defaultValue={settings.location} required />
            </label>
            <label className="grid gap-2">
              <span className="label">Phone</span>
              <input className="input" name="phone" defaultValue={settings.phone} required />
            </label>
            <label className="grid gap-2">
              <span className="label">Email</span>
              <input className="input" name="email" type="email" defaultValue={settings.email} required />
            </label>
            <label className="grid gap-2">
              <span className="label">Instagram</span>
              <input className="input" name="instagram" defaultValue={settings.instagram} required />
            </label>
            <label className="grid gap-2">
              <span className="label">Booking link</span>
              <input className="input" name="bookingLink" type="url" defaultValue={settings.booking_link} required />
            </label>
            <label className="grid gap-2">
              <span className="label">Payment link</span>
              <input className="input" name="paymentLink" type="url" defaultValue={settings.payment_link} required />
            </label>
          </div>
          <div className="mt-6">
            <SubmitButton label="Save Settings" />
          </div>
        </form>
      </section>
    </main>
  );
}
