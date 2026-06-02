import Link from "next/link";
import { ArrowRight, ClipboardList } from "lucide-react";
import { SignupQrCode } from "@/components/SignupQrCode";
import { getBusinessSettings } from "@/lib/settings";
import { templateConfig } from "@/lib/templateConfig";

export default async function QrPage() {
  const settings = await getBusinessSettings();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const signupUrl = `${siteUrl.replace(/\/$/, "")}/signup`;

  return (
    <main className="container-page grid gap-8 py-10 sm:py-16 lg:grid-cols-[0.75fr_1fr] lg:items-center">
      <div className="text-center lg:text-left">
        <p className="section-kicker">QR code</p>
        <h1 className="mt-3 text-3xl font-black leading-tight text-ink sm:text-4xl">Scan-to-signup for flyers, tables, and trainer events.</h1>
        <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
          Point parents straight to the inquiry form for {settings.business_name} at events, camps, and field sessions.
        </p>
        <Link className="btn-primary mt-6 w-full sm:w-auto" href="/signup">
          <ClipboardList size={17} aria-hidden="true" />
          {templateConfig.cta.primary}
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <div className="rounded-md bg-field p-5 text-center sm:p-8">
        <SignupQrCode signupUrl={signupUrl} />
        <p className="mx-auto mt-5 max-w-md break-all text-sm font-semibold text-slate-600">{signupUrl}</p>
      </div>
    </main>
  );
}
