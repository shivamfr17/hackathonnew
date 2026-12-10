# Supabase backend notes

This directory contains database migration files that are safe to review and apply deliberately.

## Current frontend dependencies

The current browser app uses:

- Supabase Auth for Google OAuth sessions.
- `public.profiles` to store the signed-in user's display name and avatar.
- The `scamshield-gemini` Edge Function for protected Gemini scanner analysis and chat.

The Edge Function source is deployed in Supabase and is not part of this frontend repository.

## Important: connected project already has profiles

The connected ScamShield Supabase project already contains `public.profiles`. Do not run the initial profile migration against that live project without first reviewing the existing schema and policies. The migration is primarily a bootstrap for a new Supabase project; it is not a complete schema-diff or upgrade migration.

The connected project also contains legacy `scan_history` and `review_requests` tables. This frontend refactor does not modify or delete those tables.

## Bootstrap a new Supabase project

For a genuinely new project, review and apply:

`migrations/20261210000000_create_profiles.sql`

Or use the Supabase CLI after linking the correct project:

```bash
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
```

Always confirm the linked project ref before applying migrations. Never run database migrations against production without reviewing the SQL and taking an appropriate backup.

## Required Edge Function secret

Set `GEMINI_API_KEY` as a Supabase Function Secret. Never put this secret in `index.html`, `assets/js/app.js`, a committed `.env` file or a public issue.

## Auth configuration

Configure Google OAuth credentials in Supabase Auth. Add the exact production and development callback URLs to the allowed redirect list. The frontend currently redirects OAuth users to the deployed GitHub Pages site.
