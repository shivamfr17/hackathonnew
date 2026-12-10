# Supabase backend notes

This directory contains database migration files that are safe to review and apply deliberately.

## Current frontend dependencies

The current browser app uses:

- Supabase Auth for Google OAuth sessions.
- `public.profiles` to store the signed-in user's display name and avatar.
- The `scamshield-gemini` Edge Function for protected Gemini scanner analysis and chat.

The Edge Function source is deployed in Supabase and is not part of this repository.

## Apply the profile migration

Open the SQL Editor in the intended Supabase project and run the migration:

`migrations/20261210000000_create_profiles.sql`

Or apply it with the Supabase CLI after linking the correct project:

```bash
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
```

Review the target project before running migrations. Do not link this repository to an unrelated Supabase project.

## Required Edge Function secret

Set `GEMINI_API_KEY` as a Supabase Function Secret. Never put it in `index.html`, `assets/js/app.js`, a committed `.env` file or a public issue.

## Auth configuration

Configure Google OAuth credentials in Supabase Auth. Add the exact production and development callback URLs to the allowed redirect list. The frontend currently redirects OAuth users to the deployed GitHub Pages site.
