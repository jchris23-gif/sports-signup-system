# Sports Signup System

Production-ready MVP template for private sports trainers, camps, gyms, and small academies. The default demo client is `OC Elite Soccer Training`, a fictional soccer trainer in Orange County.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase
- Resend
- Vercel-ready environment variables

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in the values.

3. Run the development server:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000`.

## Environment Variables

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
BUSINESS_NOTIFICATION_EMAIL=
ADMIN_PASSWORD=
```

`SUPABASE_SERVICE_ROLE_KEY` is used only in server actions and route handlers. Do not expose it in client code.

## Supabase

1. Create a Supabase project.
2. Open the SQL editor.
3. Run `supabase/schema.sql`.
4. Run `supabase/seed.sql` for demo business settings and sample leads.
5. Add your Supabase URL, anon key, and service role key to `.env.local` and Vercel.

The schema enables row-level security. Public visitors can insert leads and read business settings. Admin reads and updates use server-side service role access.

## Resend

1. Create a Resend API key.
2. Add `RESEND_API_KEY`.
3. Add `BUSINESS_NOTIFICATION_EMAIL`.
4. In production, replace the demo sender in `lib/email.ts` with a verified domain sender.

If Resend env vars are missing, lead submission still completes and logs a warning.

## Admin

Set `ADMIN_PASSWORD` in `.env.local`. Admin routes use a simple password form and an HTTP-only cookie for MVP protection.

Admin screens:

- `/admin`
- `/admin/leads`
- `/admin/leads/[id]`
- `/admin/settings`

## Public Pages

- `/`
- `/signup`
- `/thank-you`
- `/programs/private-training`
- `/programs/summer-camp`
- `/qr`

## Customizing For A Real Client

Most public-page customization starts in one file:

```bash
lib/templateConfig.ts
```

Use that file first when duplicating this template for a new sports client.

### Exact Customization Steps

1. Open `lib/templateConfig.ts`.
2. Update the top-level business fields:

   ```ts
   sport: "Basketball",
   businessName: "Peak Performance Hoops",
   coachName: "Coach Jordan Lee",
   location: "Austin, TX",
   bookingLink: "https://calendly.com/peak-hoops/evaluation",
   paymentLink: "https://buy.stripe.com/your-payment-link",
   phone: "(512) 555-0199",
   email: "hello@peakhoops.com",
   instagram: "https://instagram.com/peakhoops"
   ```

3. Update `cta` for the client’s preferred calls to action:

   ```ts
   cta: {
     primary: "Book a Free Evaluation",
     secondary: "View Programs",
     signupSubmit: "Submit Inquiry",
     availability: "Request Availability"
   }
   ```

4. Update `hero` for the landing page headline, subheadline, and trust points.
5. Update `programs`:
   - Rename program `title` values.
   - Edit `summary`, `details`, `benefits`, `price`, `pricingNote`, and `scheduleNote`.
   - Keep the existing `slug` values unless you also rename route folders in `app/programs`.
   - Use approved client-owned or royalty-free `image` URLs.
6. Update `testimonials` with client-specific parent/customer quotes.
7. Update `faqs` for the client’s sport, ages, location, and policies.
8. Optional: update `coach.image`, `coach.imageAlt`, `coach.bioTitle`, `coach.bioBody`, and `coach.highlights`.
9. Run verification:

   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```

### Settings That Can Be Edited In Admin

After Supabase is connected, `/admin/settings` can override these business fields without editing code:

- business name
- coach name
- location
- booking link
- payment link
- phone
- email
- instagram

Program names, sport, CTA copy, testimonials, FAQs, and page images are controlled by `lib/templateConfig.ts`.

### Supabase Seed Data

If you want the demo seed row to match a new client before deployment, update the business values in `supabase/seed.sql` to match `lib/templateConfig.ts`.

If you prefer not to edit SQL, run the seed as-is and then update the business profile in `/admin/settings`.

### Email Sender

For production, replace the demo sender in `lib/email.ts` with a sender from the client’s verified Resend domain.

## Deployment To Vercel

1. Push the repo to GitHub.
2. Import the project in Vercel.
3. Add the environment variables listed above.
4. Deploy.
5. Set `NEXT_PUBLIC_SITE_URL` to the production domain and redeploy.

## Verification

Run these commands before shipping changes:

```bash
npm run typecheck
npm run build
```
