import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, Settings } from "lucide-react";
import { templateConfig } from "@/lib/templateConfig";
import "./globals.css";

export const metadata: Metadata = {
  title: templateConfig.businessName,
  description: `${templateConfig.sport} signup and lead capture MVP for private trainers, camps, gyms, and academies.`
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="sticky top-0 z-40 border-b border-line/80 bg-white/92 backdrop-blur">
          <div className="container-page flex min-h-16 items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2 font-black text-ink">
              <span className="flex size-9 items-center justify-center rounded-md bg-turf text-white">
                OC
              </span>
              <span className="hidden sm:inline">{templateConfig.businessName}</span>
            </Link>
            <nav className="flex items-center gap-1 text-sm font-semibold sm:gap-2">
              <Link className="rounded-md px-2 py-2 text-slate-700 hover:bg-field hover:text-ink sm:px-3" href="/#programs">
                Programs
              </Link>
              <Link className="hidden rounded-md px-3 py-2 text-slate-700 hover:bg-field hover:text-ink sm:inline-flex" href="/qr">
                QR
              </Link>
              <Link className="btn-secondary hidden sm:inline-flex" href="/admin">
                <Settings size={17} aria-hidden="true" />
                Admin
              </Link>
              <Link className="btn-primary px-3 sm:px-5" href="/signup">
                <CalendarCheck size={17} aria-hidden="true" />
                <span className="hidden sm:inline">{templateConfig.cta.primary}</span>
                <span className="sm:hidden">Book</span>
              </Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="border-t border-line bg-ink text-white">
          <div className="container-page flex flex-col gap-3 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
            <p className="font-semibold">{templateConfig.businessName}</p>
            <p className="text-white/70">Demo-ready signup system for sports businesses.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
