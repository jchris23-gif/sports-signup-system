import { SubmitButton } from "@/components/SubmitButton";
import { getBusinessSettings } from "@/lib/settings";
import { templateConfig } from "@/lib/templateConfig";
import { submitLead } from "./actions";

const interestedOptions = [...templateConfig.programs.map((program) => program.title), templateConfig.cta.primary];

export default async function SignupPage() {
  const settings = await getBusinessSettings();

  return (
    <main className="bg-field/60">
      <section className="container-page grid gap-8 py-10 sm:py-12 lg:grid-cols-[0.78fr_1fr] lg:items-start">
        <div className="lg:sticky lg:top-24">
          <p className="section-kicker">Free evaluation</p>
          <h1 className="mt-3 text-3xl font-black leading-tight text-ink sm:text-5xl">Tell us about your player.</h1>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            {settings.business_name} will use this information to recommend the right training option and follow up with next steps.
          </p>
          <div className="mt-6 grid gap-3 text-sm font-semibold text-slate-700">
            <p className="rounded-md border border-line bg-white p-4">No payment required to submit an inquiry.</p>
            <p className="rounded-md border border-line bg-white p-4">The coach reviews your goals before recommending a plan.</p>
            <p className="rounded-md border border-line bg-white p-4">Booking and payment links can be sent after follow-up.</p>
          </div>
        </div>

      <form action={submitLead} className="rounded-md border border-line bg-white p-5 shadow-sm sm:p-7">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2">
            <span className="label">Parent first name</span>
            <input className="input" name="parentFirstName" autoComplete="given-name" required />
          </label>
          <label className="grid gap-2">
            <span className="label">Parent last name</span>
            <input className="input" name="parentLastName" autoComplete="family-name" required />
          </label>
          <label className="grid gap-2">
            <span className="label">Parent email</span>
            <input className="input" name="parentEmail" type="email" autoComplete="email" required />
          </label>
          <label className="grid gap-2">
            <span className="label">Parent phone</span>
            <input className="input" name="parentPhone" type="tel" autoComplete="tel" required />
          </label>
          <label className="grid gap-2">
            <span className="label">Athlete name</span>
            <input className="input" name="athleteName" required />
          </label>
          <label className="grid gap-2">
            <span className="label">Athlete age</span>
            <input className="input" name="athleteAge" type="number" min="3" max="21" required />
          </label>
          <label className="grid gap-2">
            <span className="label">Athlete position</span>
            <input className="input" name="athletePosition" placeholder="Forward, goalkeeper, midfield..." />
          </label>
          <label className="grid gap-2">
            <span className="label">Current team</span>
            <input className="input" name="currentTeam" placeholder="Club, school, or none yet" />
          </label>
          <label className="grid gap-2 md:col-span-2">
            <span className="label">Training goal</span>
            <input className="input" name="trainingGoal" placeholder="What should training help improve?" required />
          </label>
          <label className="grid gap-2">
            <span className="label">Interested in</span>
            <select className="input" name="interestedIn" required defaultValue="">
              <option value="" disabled>
                Select an option
              </option>
              {interestedOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2">
            <span className="label">Preferred days</span>
            <input className="input" name="preferredDays" placeholder="Weekdays, weekends, flexible..." />
          </label>
          <label className="grid gap-2 md:col-span-2">
            <span className="label">Message</span>
            <textarea className="input min-h-32 resize-y" name="message" placeholder="Anything else the coach should know?" />
          </label>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">Required fields are validated before the inquiry is saved.</p>
          <SubmitButton label={templateConfig.cta.signupSubmit} />
        </div>
      </form>
      </section>
    </main>
  );
}
