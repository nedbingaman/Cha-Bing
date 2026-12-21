# Cha-Bing Phase 2

Next.js + Supabase port of the household finance app.

## What is included

- App Router skeleton with Paper design tokens
- Supabase schema matching v6 (categories, recurring, accounts, balances, goals, transactions, settings, closed_periods)
- Basic email/password auth
- Login page and protected home
- RLS policies for authenticated users (single household)
- Environment example

## Setup steps (do these once)

1. Create a free Supabase project at https://supabase.com
2. In the SQL Editor, paste and run `supabase/schema.sql`
3. In Project Settings → API, copy the Project URL and anon public key
4. Copy `.env.local.example` to `.env.local` and paste the values
5. Create accounts for Ned and Katie (use the login page “Create account” or Supabase Auth UI)
6. Optionally insert user rows into `public.users` matching the auth.users ids (name, color)
7. Deploy to Vercel:
   - Push this folder to a GitHub repo (or use Vercel CLI)
   - Import the project on vercel.com
   - Add the same two environment variables
   - Deploy

## Migration from Phase 1

A script will be added to `scripts/` that reads a `cha-bing-YYYY-MM-DD.json` backup and inserts the rows. Run it after the schema is live and you have service-role access (or use the Supabase dashboard for a one-time import).

## Next

- Port Ledger, Bills, Add sheet, NW, Goals, Settings
- JSON backup / restore
- XLSX export
- PWA manifest and service worker
- December test entries

The current artifact remains the safety net until this is confirmed solid.
