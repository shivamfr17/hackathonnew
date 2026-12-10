# Security policy

ScamShield is a public cyber-safety awareness application. Its scanners use local heuristics and an authenticated Gemini Edge Function; they are not an antivirus or a live threat-intelligence service.

## Reporting a security issue

Please do not publish exploit details, private user data, access tokens, API keys or sensitive screenshots in a public issue. Use GitHub's private vulnerability reporting for this repository when it is enabled. Otherwise, contact the repository maintainer privately through their GitHub profile.

## Security boundaries

- Never commit Supabase service-role keys, Gemini API keys, Google OAuth client secrets, passwords, OTPs, UPI PINs or real victim data.
- The browser may contain only the Supabase publishable/anon key. Gemini credentials belong in Supabase Function Secrets.
- Keep Supabase Row Level Security enabled for every user-owned table and grant browser roles only the table and column permissions they need.
- The `scamshield-gemini` Edge Function must keep JWT verification enabled.
- Treat submitted messages, URLs, screenshots, QR payloads and files as untrusted input.
- Do not interpret a low-risk score as proof that a message, link or file is safe.

## Verification

Before submitting a change, run:

```bash
node --check assets/js/app.js
python scripts/validate_site.py
```

Also test the affected scanner and sign-in flow in a browser, at desktop and mobile widths.
