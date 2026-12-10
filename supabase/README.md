# Supabase backend notes

This directory contains the database migrations used by the ScamShield frontend and the connected project.

## Current project

- Project ref: `abwhnnjjcwqjrqlufhpm` (region: `ap-south-1`).
- `public.profiles`, `public.scan_history` and `public.review_requests` exist, and RLS is enabled on all three.
- The current frontend actively uses `public.profiles` and the `scamshield-gemini` Edge Function. The other two tables are retained for compatibility with the earlier Phase 2 workflow.
- `scamshield-gemini` is active with JWT verification enabled. Its source remains hosted in Supabase and is not copied into this frontend repository.

## Migrations

- `20261210000000_create_profiles.sql`: creates the profile table and owner-scoped policies for a new project. The connected project already has this table from its earlier migration history.
- `20261210152732_harden_public_table_grants.sql`: removes browser access from the anonymous role and removes unnecessary `DELETE`, `UPDATE` and `TRUNCATE` table privileges. The reviewer table retains only decision-column updates, still constrained by RLS.
- `20261210152847_optimise_review_request_policies.sql`: wraps auth helper calls in scalar subqueries and adds the missing reviewer foreign-key index. The legacy table is optional in a new deployment.

The two later migrations are written to skip the optional legacy tables when those tables are absent. The current project has older migration-history entries that are not all represented in this frontend repository; do not assume this repository is a complete historical dump of the database.

## Applying migrations

The two hardening/performance migrations have already been applied to the connected project. For future changes:

1. Confirm the project ref before any migration.
2. Review the SQL and take an appropriate backup before production schema changes.
3. Prefer a new, timestamped migration rather than editing a migration that has already been applied.
4. Explicitly revoke unneeded privileges from `anon` and `authenticated`, then grant only required operations. The project-level default-privilege settings could not be changed with the available database role, so new tables must be hardened in their own migration.

The initial profile migration is a bootstrap, not a schema-diff migration for the existing project.

## Required Edge Function secret

Set `GEMINI_API_KEY` as a Supabase Function Secret. Never put this secret in `index.html`, `assets/js/app.js`, a committed `.env` file or a public issue.

## Auth configuration

Configure Google OAuth credentials in Supabase Auth. Add the exact production and development callback URLs to the allowed redirect list.
