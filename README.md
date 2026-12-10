# ScamShield India

**Your Digital Safety Companion** — a browser-based cyber-safety platform that helps people recognise common warning signs in suspicious links, messages, emails, QR codes, screenshots and files.

<p align="center">
  <a href="https://shivamfr17.github.io/hackathonnew/">Live website</a> ·
  <a href="https://github.com/shivamfr17/hackathonnew">Source code</a>
</p>

> ScamShield is an awareness and learning tool. It is not an antivirus, a live threat-intelligence service, or a guarantee that content is safe.

## Features

- **URL checks:** inspect URL structure, shortened links, look-alike domains, suspicious wording and risky file extensions without opening the destination.
- **Message and email checks:** identify common urgency, impersonation, payment and credential-harvesting patterns.
- **Screenshot checks:** extract visible text with Tesseract.js OCR before analysing it.
- **QR checks:** decode QR content with jsQR without automatically opening its destination.
- **File and media checks:** inspect basic file metadata, calculate SHA-256 fingerprints and preview supported media.
- **Gemini assistance:** signed-in users can request AI analysis and use the Ask Gemini assistant through a protected Supabase Edge Function.
- **Learn and Get Help:** practical cyber-safety guidance, a quiz and Indian cybercrime reporting resources.
- **Multilingual interface:** English, Hindi, Marathi, Bengali, Tamil, Telugu, Gujarati, Kannada, Malayalam and Punjabi.

## Technology

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, vanilla JavaScript |
| Authentication and database | Supabase Auth, PostgreSQL and Row Level Security |
| AI | Google Gemini through a Supabase Edge Function |
| OCR | Tesseract.js |
| QR decoding | jsQR |
| File fingerprinting | Web Crypto API (SHA-256) |
| Hosting | GitHub Pages |

## Repository structure

The frontend is separated by responsibility so contributors can find and maintain code quickly.

```text
hackathonnew/
├── index.html                     # Page structure and semantic markup
├── README.md                      # Project overview and setup guide
├── CONTRIBUTING.md                # Contribution and code organisation guide
├── .gitignore                     # Local-only files and secrets to exclude
├── .github/workflows/
│   └── validate.yml               # Automated JavaScript and static-site checks
│
├── assets/
│   ├── css/
│   │   └── styles.css              # All application styles
│   ├── js/
│   │   └── app.js                  # Application logic and scanner interactions
│   ├── images/                     # Image assets used by the interface
│   ├── icons/                      # Standalone icon assets
│   └── videos/                     # Demonstration and interface videos
│
├── docs/
│   └── ARCHITECTURE.md             # Frontend and service architecture
│
├── scripts/
│   └── validate_site.py            # Dependency-free HTML and asset checks
├── SECURITY.md                     # Security reporting and boundaries
└── supabase/
    ├── README.md                   # Backend setup and migration notes
    └── migrations/
        ├── 20261210000000_create_profiles.sql
        ├── 20261210152732_harden_public_table_grants.sql
        └── 20261210152847_optimise_review_request_policies.sql
```

### Frontend file responsibilities

- `index.html` contains page sections, forms, dialogs, navigation and accessible UI markup. It links to the stylesheet and JavaScript entry point.
- `assets/css/styles.css` contains the visual system, responsive layouts, component styles and animations.
- `assets/js/app.js` contains language handling, Supabase client setup, authentication, local detection rules, scanner workflows and Gemini chat integration.
- `assets/images/`, `assets/icons/` and `assets/videos/` are reserved for static media. Keep media files in these folders rather than embedding large files into HTML.

The app uses plain browser technologies; there is no npm build step or bundler required. GitHub Actions checks JavaScript syntax and validates HTML IDs, local assets, and the absence of inline script/event-handler code.

## Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/shivamfr17/hackathonnew.git
   cd hackathonnew
   ```

2. Start a local static server:

   ```bash
   python -m http.server 8000
   ```

3. Visit [http://localhost:8000](http://localhost:8000).

A static server is recommended instead of opening the HTML file directly. The browser-side checks can run locally. Google OAuth and Gemini also require the configured Supabase project, allowed redirect URLs and deployed Edge Function.

## Supabase setup

The browser uses the Supabase project configuration in `assets/js/app.js`. The frontend must only contain a **publishable/anon key**. Never add a service-role key or Gemini API key to browser code.

For a new Supabase project:

1. Enable Google as an Auth provider and configure the OAuth credentials.
2. Add the deployed website URL and any development URL to the Supabase Auth redirect allow-list.
3. Apply the SQL migrations in `supabase/migrations/` in timestamp order using the Supabase SQL editor or Supabase CLI.
4. Deploy the `scamshield-gemini` Edge Function and enable JWT verification.
5. Store `GEMINI_API_KEY` in Supabase Function Secrets, not in this repository.
6. Configure the Edge Function CORS allow-list for the website origin.

See [supabase/README.md](supabase/README.md) for details.

**Backend boundary:** the Edge Function source is hosted in Supabase and is not included in this frontend repository. The profile migration bootstraps the table used by the current frontend. The later hardening and performance migrations adjust privileges, reviewer policies and indexes; they do not delete or rewrite legacy table records. The connected project also has older migration-history entries that are not a complete part of this frontend repository.

## Deploy with GitHub Pages

The site is designed for GitHub Pages and serves directly from the repository root.

1. Commit and push changes to `main` after reviewing them.
2. In GitHub, open **Settings → Pages** and confirm the intended branch/folder publishing source.
3. Wait for the Pages deployment to complete.
4. Verify the live site: https://shivamfr17.github.io/hackathonnew/

No build command is needed.

## Security and privacy notes

- Local checks are heuristic and do not visit links or query a live phishing database.
- Gemini requests send the submitted text or supported media to Google through the Edge Function. Do not submit passwords, OTPs, UPI PINs, full payment-card details or other secrets.
- The Gemini API key must remain in Supabase Function Secrets.
- Keep Row Level Security enabled for user data and grant browser roles only the operations they need. The database hardening migration removes anonymous table access and unnecessary bulk privileges.
- Read [SECURITY.md](SECURITY.md) before changing authentication, database policies or the Gemini function.
- A SHA-256 hash is a file fingerprint; calculating it does not scan a file for malware.
- Gemini can be inaccurate. Verify important claims through an organisation's official website, app or phone number.

For suspected financial cyber fraud in India, contact your bank immediately, call **1930**, and report at [cybercrime.gov.in](https://cybercrime.gov.in/).

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before changing the project. Keep markup, styles, JavaScript, media assets and Supabase migrations in their respective locations.
