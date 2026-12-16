# Marvel Hub

An independent fan-made guide to Marvel films and series across studios and continuities. Marvel Hub is not affiliated with Marvel or its parent companies.

## What’s here

- A responsive landing experience and an intro that appears once per browser session (replay it from Settings).
- Searchable catalogue with grid, franchise rows, list, and release timeline views.
- Separate movie, television, and title detail routes; missing metadata and ratings are explicitly marked.
- Dark and light themes, saved in the browser and in a signed-in profile when Supabase is configured.
- Supabase email/password auth, per-account watchlists, watched status, and RLS migration.
- Founder page with clearly marked placeholder content until the founder supplies their bio and photo.
- Contact form that reports an explicit setup/delivery error until a real Resend email service is configured.

## Stack

- Next.js App Router, React, TypeScript, Tailwind CSS 4
- Supabase Auth and Postgres (`@supabase/ssr`, `@supabase/supabase-js`)
- Resend REST API for contact delivery

## Local development

1. Use Node.js 20.9 or later.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env.local` and add credentials for the services you configure. The app can be explored without credentials; auth and contact delivery will clearly report when they are unavailable.
4. Apply `supabase/migrations/202611050001_initial_schema.sql` in the Supabase SQL editor.
5. Seed the curated starter archive into Supabase:

   ```bash
   npm run seed:catalogue
   ```

   The seed script uses `NEXT_PUBLIC_SUPABASE_URL` and the server-only `SUPABASE_SERVICE_ROLE_KEY`. Never expose the service-role key to the browser or commit it.
6. Start the development server:

   ```bash
   npm run dev
   ```

   Visit [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public Supabase key used with RLS |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side catalogue seeding only; never use in client code |
| `TMDB_API_KEY` | Reserved for the planned TMDB metadata sync |
| `RESEND_API_KEY` | Resend server API key for the contact form |
| `RESEND_FROM_EMAIL` | Verified sender address for Resend |
| `CONTACT_EMAIL` | Destination for contact messages |

Supabase Auth supports email/password. OAuth is not enabled; add a provider in Supabase when its credentials are available. Configure Supabase email confirmation and password-reset redirect URLs for your local and production origins.

## Catalogue scope and data

The checked-in archive is a curated starter catalogue, not yet the comprehensive, continuously verified A–F catalogue described in the product brief. It contains release-date and studio metadata for selected theatrical films and series through 2025; unavailable cast, runtime, synopsis, trailer, rating, and chronology are left blank rather than invented. Ratings display as “Not yet rated.” No upcoming release dates are claimed until verified. The Supabase `content` table is prepared for the full schema; the seed command imports only the checked-in starter entries.

`TMDB_API_KEY` is not wired to a live importer yet. Before calling the archive complete, add a verified TMDB/official-announcement sync, expand coverage to TV movies and specials, and populate artwork, credits, genres, ratings with sources, and verified chronological order.

## Contact and founder content

The founder page intentionally uses placeholder copy and abstract artwork. Replace it only after the founder supplies approved name, bio, and photo. The contact page does not invent an email or social account; its form requires `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_EMAIL`. Without those values, the API responds with an explicit service-unavailable message.

## Validation and deployment

```bash
npm run lint
npm run build
```

Responsive breakpoints are designed for mobile (375px), tablet (768px), and desktop (1280px+). No Vercel project or GitHub remote is configured. Add one only after confirming the destination repository, credentials, Supabase project, and production contact details.

## Screenshots

Screenshots will be added after a configured deployment is available.
