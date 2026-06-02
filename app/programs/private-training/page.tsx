import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { getBusinessSettings } from "@/lib/settings";
import { getProgramByKey } from "@/lib/templateConfig";

export default async function PrivateTrainingPage() {
  const settings = await getBusinessSettings();
  const program = getProgramByKey("privateTraining");

  return (
    <main>
      <section className="bg-ink text-white">
        <div className="container-page grid gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <div>
            <SectionHeader
              kicker={program.title}
              title={program.heroTitle}
              body={program.heroBody}
              tone="dark"
            />
            <Link className="btn-primary mt-6 w-full bg-sun text-ink hover:bg-white sm:w-auto" href="/signup">
              {program.ctaText}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <Image
            src={program.image}
            alt={program.imageAlt}
            width={1100}
            height={640}
            className="h-64 w-full rounded-md object-cover shadow-soft sm:h-80"
          />
        </div>
      </section>

      <section className="container-page grid gap-8 py-12 sm:py-16 lg:grid-cols-[1fr_0.75fr]">
        <div>
          <h2 className="text-2xl font-black">Who it is for</h2>
          <p className="mt-3 leading-7 text-slate-600">
            {program.whoFor}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {program.benefits.map((benefit) => (
              <div key={benefit} className="flex gap-3 rounded-md border border-line bg-white p-4">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-turf" aria-hidden="true" />
                <p className="font-semibold text-slate-700">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
        <aside className="rounded-md border border-line bg-white p-5 shadow-sm sm:p-6">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-clay">Pricing placeholder</p>
          <p className="mt-3 text-3xl font-black">{program.price}</p>
          <p className="mt-3 text-slate-600">{program.pricingNote}</p>
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.16em] text-clay">Schedule placeholder</p>
          <p className="mt-3 text-slate-600">{program.scheduleNote} in {settings.location}.</p>
          <Link className="btn-primary mt-6 w-full" href="/signup">
            {program.ctaText}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </aside>
      </section>
    </main>
  );
}
