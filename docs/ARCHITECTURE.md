# ScamShield architecture

## High-level structure

ScamShield is a static, browser-first application. GitHub Pages serves the HTML, CSS and JavaScript. No server-side application runtime or frontend build pipeline is required.

```text
Browser
  ├── index.html
  ├── assets/css/styles.css
  └── assets/js/app.js
       ├── Local detection rules
       ├── Tesseract.js (screenshot OCR)
       ├── jsQR (QR decoding)
       ├── Web Crypto API (SHA-256)
       ├── Supabase Auth (Google OAuth)
       └── Supabase Edge Function: scamshield-gemini
                    └── Google Gemini API
```

## Request paths

### Local scanner path

1. A visitor enters a URL, message, email or supported file.
2. Browser-side code performs the relevant local checks or extraction.
3. The interface presents warning signs and practical guidance.
4. Local checks do not open a submitted URL, query a live reputation service or prove a file is malware-free.

### Gemini path

1. The visitor signs in using Supabase Auth.
2. The browser invokes the `scamshield-gemini` Edge Function with the user's session.
3. The Edge Function calls Gemini using a server-side secret.
4. The function returns the analysis or chat response to the browser.

The Gemini API key must never be embedded in frontend assets.

## Data boundary

The current frontend upserts the signed-in user's display name and avatar into `public.profiles`. The profile row ID corresponds to the Supabase Auth user ID. The profile migration enables RLS and limits reads/writes to the authenticated owner.

The current frontend does not persist new scan history or Gemini chat history. Legacy tables, if present in the connected project, are outside this migration and are not altered.

## Deployment

GitHub Pages hosts the static frontend from the repository root. Supabase Auth, PostgreSQL and the Edge Function are managed separately in the configured Supabase project. Changes to SQL migrations must be applied deliberately to the intended project.
