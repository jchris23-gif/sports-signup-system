import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarCheck, CheckCircle2, Clock, MapPin, ShieldCheck, Trophy } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { faqs, programs, testimonials } from "@/lib/demoContent";
import { getBusinessSettings } from "@/lib/settings";
import { templateConfig } from "@/lib/templateConfig";

export default async function HomePage() {
  const settings = await getBusinessSettings();

  return (
    <main>
      <section className="relative overflow-hidden bg-ink text-white">
        <Image
          src={templateConfig.programs[1].image}
          alt={templateConfig.programs[1].imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-38"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/88 via-ink/70 to-ink/94" />
        <div className="container-page relative grid min-h-[calc(100svh-4rem)] items-center gap-8 py-12 sm:py-16 lg:min-h-[760px] lg:grid-cols-[1fr_0.72fr]">
          <div className="max-w-3xl">
            <p className="section-kicker !text-sun">{templateConfig.hero.kicker}</p>
            <h1 className="mt-4 text-4xl font-black leading-[1.04] text-white sm:text-5xl lg:text-6xl">
              {templateConfig.hero.headline}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/82 sm:text-xl sm:leading-8">
              {templateConfig.hero.subheadline}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link className="btn-primary w-full bg-sun text-ink hover:bg-white sm:w-auto" href="/signup">
                <CalendarCheck size={18} aria-hidden="true" />
                {templateConfig.cta.primary}
              </Link>
              <Link className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white hover:text-ink focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-ink sm:w-auto" href="#programs">
                {templateConfig.cta.secondary}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-7 grid gap-3 text-sm font-semibold text-white/82 sm:grid-cols-3">
              <span className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 py-2">
                <MapPin size={17} className="text-sun" aria-hidden="true" />
                {settings.location}
              </span>
              <span className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 py-2">
                <Trophy size={17} className="text-sun" aria-hidden="true" />
                {templateConfig.hero.trustPoints[0]}
              </span>
              <span className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 py-2">
                <Clock size={17} className="text-sun" aria-hidden="true" />
                {templateConfig.hero.trustPoints[1]}
              </span>
            </div>
          </div>
          <div className="hidden rounded-md border border-white/15 bg-white/10 p-5 backdrop-blur lg:block">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-sun">{templateConfig.cta.primary}</p>
            <p className="mt-3 text-3xl font-black">{settings.coach_name}</p>
            <p className="mt-3 leading-7 text-white/78">Technical sessions, clear feedback, and parent-friendly next steps after every inquiry.</p>
            <div className="mt-6 grid gap-3">
              {templateConfig.programs[0].details.map((item) => (
                <p key={item} className="flex items-center gap-3 rounded-md bg-white/10 px-4 py-3 text-sm font-bold">
                  <ShieldCheck size={17} className="text-sun" aria-hidden="true" />
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="programs" className="container-page py-12 sm:py-16">
        <SectionHeader
          kicker="Programs"
          title="Choose the training path that fits the player."
          body={`Start with ${templateConfig.cta.primary.toLowerCase()}, then move into the right ${templateConfig.sport.toLowerCase()} training plan.`}
        />
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {programs.map((program) => (
            <article key={program.title} className="rounded-md border border-line bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-turf hover:shadow-soft sm:p-6">
              <h3 className="text-xl font-black">{program.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{program.summary}</p>
              <ul className="mt-5 space-y-2">
                {program.details.map((detail) => (
                  <li key={detail} className="flex gap-2 text-sm font-semibold text-slate-700">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-turf" aria-hidden="true" />
                    {detail}
                  </li>
                ))}
              </ul>
              <Link className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-turf hover:text-ink" href={program.slug}>
                Learn more
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-field py-12 sm:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader kicker="Who it's for" title={`For ${templateConfig.sport.toLowerCase()} players who want sharper reps than team practice can provide.`} />
            <div className="mt-6 grid gap-3 text-slate-700 sm:grid-cols-2 lg:grid-cols-1">
              {["Club players preparing for tryouts", "Athletes who need more confidence on the ball", "Families looking for structured summer development", "Players who want specific technical feedback"].map((item) => (
                <p key={item} className="rounded-md border border-line bg-white p-4 font-semibold">
                  {item}
                </p>
              ))}
            </div>
          </div>
          <div>
            <SectionHeader kicker="How it works" title="A simple funnel from inquiry to booked training." />
            <ol className="mt-6 space-y-4">
              {["Parent submits the signup form.", "Coach follows up with an evaluation link.", "Player completes an evaluation or intro session.", "Family chooses the right training plan."].map((step, index) => (
                <li key={step} className="flex gap-4 rounded-md border border-line bg-white p-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-ink text-sm font-black text-white">
                    {index + 1}
                  </span>
                  <span className="font-semibold text-slate-700">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="container-page grid gap-8 py-12 sm:py-16 lg:grid-cols-[0.8fr_1fr] lg:gap-10">
        <Image
          src={templateConfig.coach.image}
          alt={templateConfig.coach.imageAlt}
          width={900}
          height={760}
          className="h-72 w-full rounded-md object-cover shadow-soft sm:h-96 lg:h-full lg:min-h-80"
        />
        <div>
          <SectionHeader
            kicker="Coach bio"
            title={`${settings.coach_name} ${templateConfig.coach.bioTitle}`}
            body={templateConfig.coach.bioBody}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-md border border-line bg-white p-5">
              <p className="text-3xl font-black text-turf">{templateConfig.coach.highlights[0].label}</p>
              <p className="mt-2 text-sm font-semibold text-slate-700">{templateConfig.coach.highlights[0].description}</p>
            </div>
            <div className="rounded-md border border-line bg-white p-5">
              <p className="text-3xl font-black text-clay">{templateConfig.coach.highlights[1].label}</p>
              <p className="mt-2 text-sm font-semibold text-slate-700">{templateConfig.coach.highlights[1].description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-12 text-white sm:py-16">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <SectionHeader
            kicker="Schedule and pricing"
            title="Simple pricing and clear next steps help parents act."
            body="Add real session packages, field availability, seasonal camps, and payment links for each client."
            tone="dark"
          />
          <div className="rounded-md bg-white p-5 text-ink sm:p-6">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-clay">Demo package</p>
            <p className="mt-3 text-3xl font-black">{templateConfig.programs[0].price}</p>
            <p className="mt-2 text-slate-600">{templateConfig.programs[0].pricingNote}</p>
            <Link className="btn-primary mt-6 w-full" href="/signup">
              {templateConfig.cta.availability}
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-12 sm:py-16">
        <SectionHeader kicker="Testimonials" title="Proof that speaks to parents." />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className="rounded-md border border-line bg-white p-6">
              <blockquote className="leading-7 text-slate-700">{testimonial.quote}</blockquote>
              <figcaption className="mt-4 text-sm font-bold text-ink">{testimonial.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-field py-12 sm:py-16">
        <div className="container-page">
          <SectionHeader kicker="FAQ" title="Answer the questions parents ask before they book." />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-md border border-line bg-white p-5">
                <h3 className="font-black">{faq.question}</h3>
                <p className="mt-2 leading-7 text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-12 sm:py-16">
        <div className="rounded-md bg-turf p-6 text-white shadow-soft sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sun">Next step</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-black sm:text-4xl">Ready to see if training is a fit?</h2>
          <p className="mt-3 max-w-2xl text-white/85">Submit the form and {settings.coach_name} will follow up with next steps.</p>
          <Link className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-white px-5 py-3 text-sm font-bold text-turf sm:w-auto" href="/signup">
            {templateConfig.cta.primary}
          </Link>
        </div>
      </section>
    </main>
  );
}
