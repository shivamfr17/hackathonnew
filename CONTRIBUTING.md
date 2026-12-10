# Contributing to ScamShield

Thanks for helping improve ScamShield. Keep changes focused, understandable and safe for a public static website.

## Where code belongs

- HTML structure and accessible page markup: `index.html`
- Styling, responsive rules and animations: `assets/css/styles.css`
- Browser behaviour and scanner logic: `assets/js/app.js`
- Images, icons and videos: the matching folder under `assets/`
- Database schema changes: new, timestamped SQL files under `supabase/migrations/`
- Architecture and setup explanations: `docs/` and the relevant README

## Development checklist

1. Run the site with `python -m http.server 8000`.
2. Test the affected flow at desktop and mobile widths.
3. Check browser developer tools for JavaScript errors and failed network requests.
4. Verify guest/local checks still work and signed-in features handle missing sessions gracefully.
5. Never commit passwords, OAuth client secrets, service-role keys, Gemini API keys, personal data or real scam victim data.
6. Keep user data protected with Row Level Security. Every new user-owned table needs explicit user-scoped policies.
7. Update documentation when setup, behaviour or limitations change.

## Pull requests

Describe the user-visible change, list the files affected, explain how it was tested and call out any required Supabase configuration or migration.
