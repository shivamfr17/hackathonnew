# Contributing to ScamShield

Thanks for helping improve ScamShield. Keep changes focused, understandable and safe for a public static website.

## Where code belongs

- HTML structure and accessible page markup: `index.html`
- Styling, responsive rules and animations: `assets/css/styles.css`
- Browser behaviour and scanner logic: `assets/js/app.js`
- Images, icons and videos: the matching folder under `assets/`
- Database schema changes: new, timestamped SQL files under `supabase/migrations/`
- Static-site validation: `scripts/validate_site.py`
- Architecture and setup explanations: `docs/` and the relevant README

## Development checklist

1. Run the site with `python -m http.server 8000`.
2. Run `node --check assets/js/app.js` and `python scripts/validate_site.py`.
3. Test the affected flow at desktop and mobile widths.
4. Check browser developer tools for JavaScript errors and failed network requests.
5. Verify guest/local checks still work and signed-in features handle missing sessions gracefully.
6. Never commit passwords, OAuth client secrets, service-role keys, Gemini API keys, personal data or real scam victim data.
7. Keep Row Level Security enabled. Every user-owned table needs explicit owner-scoped policies and least-privilege grants; RLS does not replace table grants.
8. Update documentation when setup, behaviour or limitations change.

## Pull requests

Describe the user-visible change, list the files affected, explain how it was tested and call out any required Supabase configuration or migration.
