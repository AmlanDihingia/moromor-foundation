# Moromor Foundation

A **Next.js (App Router) + TypeScript + Tailwind CSS + Supabase** landing page for **Moromor Foundation**, built to match the reference design system (`Baloo Da 2`, `Hind Siliguri`, Moromor Red `#B3262F`, Marigold `#F2A81D`, River `#1D6B66`, Blush `#F7DAD3`, and the custom `MOROMOR` heart-O SVG wordmark).

## What's included

- **Landing page (`src/app/page.tsx`)** — All sections from the reference page: header navigation, hero with woven gamosa-inspired graphic, red statement banner, 5 program cards (`Moromor Little Ones`, `Moromor Xopun`, `Moromor Aita-Koka`, `Moromor Ekhaj`, `Moromor Ghor`), `Ek Moromor Kombol` campaign progress card, 5-step `Belong` section, `Open books` transparency counters, `Wear the love` showcase, `Join` form, and footer.
- **Supabase integration**
  - `supabase/schema.sql` — Tables with Row Level Security (RLS):
    - `public.campaign_metrics` (public read) — powers the live `Ek Moromor Kombol` progress counter and `Open books` numbers.
    - `public.supporters` (public insert only; reads are restricted for privacy) — stores form submissions from `#join`.
    - `public.impact_ledger` (public read) — ready for future receipt-level public transparency entries.
  - Typed `Database` definitions (`src/lib/supabase/types.ts`), browser client (`src/lib/supabase/client.ts`), and SSR server client (`src/lib/supabase/server.ts`).
  - Next.js Server Action (`src/app/actions.ts`) + Zod validation (`src/lib/validation.ts`) powering the `#join` form.
  - REST endpoints: `GET /api/metrics` and `POST /api/supporters`.
  - Graceful fallback: before Supabase env vars are added, the UI renders cleanly with the initial `0` counters and prompts you to connect `.env.local`.

## Setup

1. **Install dependencies** (already done if generated here):

   ```bash
   npm install
   ```

2. **Create a Supabase project** at [supabase.com](https://supabase.com), then run the contents of `supabase/schema.sql` in **SQL Editor**.

3. **Configure environment variables**:

   ```bash
   cp .env.example .env.local
   ```

   Update `.env.local` with your project's **Project URL** and **anon public key** from **Project Settings → API**:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

4. **Run the development server**:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — Start local dev server
- `npm run build` — Production build
- `npm run start` — Serve production build
- `npm run typecheck` — TypeScript check (`tsc --noEmit`)
- `npm run lint` — ESLint check
