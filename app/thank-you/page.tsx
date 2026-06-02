import Link from "next/link";
import { ArrowLeft, CalendarCheck, CreditCard } from "lucide-react";
import { getBusinessSettings } from "@/lib/settings";
import { templateConfig } from "@/lib/templateConfig";

export default async function ThankYouPage() {
  const settings = await getBusinessSettings();

  return (
    <main className="field-mark bg-field">
      <section className="container-page flex min-h-[calc(100svh-8rem)] items-center py-10 sm:py-16">
      <div className="mx-auto max-w-3xl rounded-md border border-line bg-white p-6 text-center shadow-soft sm:p-8">
        <p className="section-kicker">Inquiry received</p>
        <h1 className="mt-3 text-3xl font-black leading-tight text-ink sm:text-4xl">Thanks for reaching out.</h1>
        <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
          We received your training inquiry and will follow up shortly with availability, evaluation details, and the best next step for your player.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <a className="btn-primary" href={settings.booking_link}>
            <CalendarCheck size={18} aria-hidden="true" />
            {templateConfig.cta.primary}
          </a>
          <a className="btn-secondary" href={settings.payment_link}>
            <CreditCard size={18} aria-hidden="true" />
            Payment Link
          </a>
        </div>
        <Link className="btn-secondary mt-6" href="/">
          <ArrowLeft size={18} aria-hidden="true" />
          Return Home
        </Link>
      </div>
      </section>
    </main>
  );
}
