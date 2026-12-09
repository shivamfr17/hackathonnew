# ScamShield — Your Digital Safety Companion

ScamShield is a browser-based cyber-safety assistant built to help people recognise common signs of online scams before they click, reply, install a file or send money. It combines quick local warning-sign checks with optional Gemini AI analysis, then explains the result in simple language.

> **Live website:** https://shivamfr17.github.io/hackathonnew/  
> **Source code:** https://github.com/shivamfr17/hackathonnew

ScamShield is an awareness and learning tool. It is **not** an antivirus, a live threat-intelligence service or a guarantee that a message, link or file is safe.

---

## What it can do

### 1. Scan suspicious content

The **Check Something** workspace contains six scanners:

| Scanner | What it does |
| --- | --- |
| URL scanner | Checks a link for warning signs such as shortened domains, IP-based hosts, look-alike domains, suspicious wording and risky file extensions. It does not open the website. |
| Message scanner | Looks for urgency, threats, requests for OTPs or PINs, fake prizes, KYC pressure, suspicious job offers, remote-access requests and links. |
| Email scanner | Checks the sender address and email body for suspicious domains, generic greetings, impersonation patterns and unexpected attachment language. |
| Screenshot scanner | Uses Tesseract.js OCR to read text from a screenshot, then checks the extracted text. OCR works best with English text and can make mistakes. |
| QR scanner | Uses jsQR to decode a QR image without opening its destination. It checks decoded links and UPI payment payloads. |
| File & media scanner | Checks file names and extensions, calculates a SHA-256 fingerprint for supported files, and previews photos, video and audio. Signed-in users can also send supported media to Gemini for analysis. |

### 2. Combine local checks with Gemini

A scan starts with **browser-side rules**. When a user is signed in and Gemini is available, ScamShield sends the content or supported media to the protected Supabase Edge Function for Gemini analysis.

The result can include a risk level, score, explanation, warning signs and practical next steps. The interface keeps the local rule result available as an additional signal.

- Guest users can use the local rule checks.
- Google sign-in is required for Gemini analysis and the Ask Gemini chat.
- The Gemini API key is kept in Supabase Function Secrets. It is not placed in the public HTML.
- Gemini analysis is advisory; AI can be wrong and cannot guarantee safety.

### 3. Ask Gemini

A small floating **Ask Gemini** button opens a chat panel. It can explain ScamShield features, answer general digital-safety questions and give guidance about suspicious messages. Chat requests use the same protected Supabase Edge Function as the scanners.

Chat messages are held in the current page session; this implementation does not save chat history to the database.

### 4. Defence Centre — J.A.R.V.I.S. vs U.L.T.R.O.N.

The Phase 2 Defence Centre demonstrates a human-review workflow:

1. A user runs a scan and receives an automated result.
2. For an eligible result, the user can request human review.
3. The original content and automated result are submitted to Supabase as a pending review request.
4. A reviewer can inspect the report, choose **SUSPICIOUS**, **LEGITIMATE** or **INCONCLUSIVE**, and provide a written reason.
5. A reviewed report can be marked resolved.

**Important: the Defence Centre contains both real and simulated records.**

- Live review requests are stored in the Supabase `review_requests` table.
- Sample/demo reports (including the false-positive challenge) are stored in the browser's `localStorage` and are labelled as simulated.
- A normal signed-in user can track their own live requests. Reviewer controls require the signed-in user's Supabase JWT to contain `app_metadata.role = "reviewer"`.
- Demo review actions update only the local demo records; they do not create or update real database reports.

### 5. Evidence, learning and help

- **Evidence Vault:** shows saved scan summaries and can export them as JSON. Guest summaries are stored in the browser; signed-in summaries are stored in Supabase.
- **Scam DNA:** groups matching domains and file fingerprints found in saved scan summaries. A match is a lead for review, not proof of a connection or identity.
- **Learn:** short cyber-safety lessons and a quick quiz.
- **Business checklist:** a practical checklist for account, email, device, backup and incident readiness.
- **Get help:** step-by-step guidance for common situations such as lost money, shared OTP/PIN, clicked links, suspicious apps and hacked accounts. The page links to India's cybercrime helpline **1930** and [cybercrime.gov.in](https://cybercrime.gov.in/).

The website interface includes language options for English, Hindi, Marathi, Bengali, Tamil, Telugu, Gujarati, Kannada, Malayalam and Punjabi. Gemini requests are also given the currently selected language.

---

## How it was built

ScamShield was built as a lightweight static web application. The frontend is a single `index.html` file containing the page markup, responsive CSS and browser JavaScript. There is no React, Vite, Node.js build step or package installation required to serve the current frontend.

### Technology stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure, scanner forms, dialogs and workspaces |
| CSS3 | Responsive layout, components, scanner states and visual theme |
| Vanilla JavaScript | Navigation, local rules, validation, UI updates and browser storage |
| Supabase JavaScript client v2 | Browser connection to Supabase |
| Supabase Auth | Google OAuth sign-in and session handling |
| Supabase Postgres + Row Level Security (RLS) | Profiles, scan summaries and human-review records |
| Supabase Edge Functions (Deno) | Protected server-side Gemini requests |
| Google Gemini 3.8 Flash API | AI-assisted analysis and the floating chat assistant |
| Tesseract.js 5.1.1 | OCR text extraction from screenshots |
| jsQR 1.4.0 | QR-code decoding |
| Web Crypto API | SHA-256 file fingerprints |
| GitHub Pages | Static website hosting |

### Scan and chat flow

```mermaid
flowchart TD
    A[User submits link, message, email, screenshot, QR or file] --> B[Browser-side checks]
    B --> C[Local result and warning signs]
    B --> D{Signed in and Gemini available?}
    D -- No --> E[Show local checks and limitations]
    D -- Yes --> F[Supabase Edge Function]
    F --> G[Gemini API]
    G --> H[AI analysis returned to browser]
    C --> I[Combined result]
    H --> I
    I --> J[User may request human review]
    J --> K[Supabase review_requests]
    K --> L[Reviewer decision and resolution]
```

The floating chat follows a shorter path: the browser sends the conversation to the authenticated `scamshield-gemini` Edge Function, which calls Gemini and returns the response.

### How the detection logic works

The local URL rules inspect URL structure and suspicious patterns. Message and email checks use weighted text patterns, sender-domain clues and any links found in the content. QR codes are decoded before their payload is checked. Screenshot text is extracted by OCR before the message rules run.

For files, the browser checks the filename and extension and can calculate a SHA-256 hash. The app can open a VirusTotal lookup link for that hash, but it does not automatically upload the file to VirusTotal or scan the file with an antivirus engine.

---

## Architecture and data

### Frontend

The current GitHub repository contains:

```text
hackathonnew/
├── index.html   # Complete static frontend: HTML, CSS and browser JavaScript
└── README.md    # Project documentation
```

The Supabase Edge Function is deployed in the connected Supabase project and is currently managed there; its source and database migration files are **not yet checked into this GitHub repository**.

### Supabase tables

The connected backend currently uses these public tables:

| Table | Purpose |
| --- | --- |
| `profiles` | User display name and avatar details linked to the authenticated Supabase user |
| `scan_history` | Scan summaries: scanner, title, risk level, score, indicator, signal count and timestamp |
| `review_requests` | Submitted content, original automated result, review status, human classification, reviewer explanation and timestamps |

Row Level Security is enabled on these tables. Policies restrict profile and scan-history access to the owning user. Review-request policies allow users to submit and read their own requests, while users with the reviewer role can read all requests and update human decisions.

**Data handling:**
- Normal scan history stores summaries, not the original message or original uploaded file.
- When a user explicitly requests a human review, the review request stores the submitted content and the automated result in Supabase.
- Demo review records are saved in browser `localStorage`.
- Chat history is kept in page memory and is not written to a ScamShield database table.
- For Gemini analysis, the relevant text or supported media is sent to Google through the Edge Function. Do not submit passwords, OTPs, UPI PINs, full card details or other secrets.

---

## Run the frontend locally

You only need a modern browser and an internet connection for the CDN libraries and connected services.

1. Clone the repository:

   ```bash
   git clone https://github.com/shivamfr17/hackathonnew.git
   cd hackathonnew
   ```

2. Start a simple static server (optional, but useful for local testing):

   ```bash
   python -m http.server 8000
   ```

3. Open [http://localhost:8000](http://localhost:8000).

The local rule checks can run in the browser. To use Google sign-in and Gemini from a local origin, configure that origin in the Supabase Auth redirect allow-list and in the Edge Function CORS allow-list. The deployed function currently allows the production GitHub Pages origin.

## Backend configuration for a separate deployment

The live website is already connected to its Supabase project. To run your own copy, create/configure your own Supabase project and update the frontend constants in `index.html`:

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY` (use the project's publishable/anon client key, never a service-role key)

Then configure:

1. Enable Google as an OAuth provider in Supabase Auth and add your website URL to the allowed redirect URLs.
2. Create the `profiles`, `scan_history` and `review_requests` tables with the required columns, foreign keys and RLS policies described above.
3. Deploy a Supabase Edge Function named `scamshield-gemini` with JWT verification enabled.
4. Add `GEMINI_API_KEY` as a **Supabase Function Secret**. Never put this secret in `index.html`, GitHub or a public README.
5. Set the Edge Function CORS allow-list to your website origin.
6. Grant reviewer access through the trusted Supabase `app_metadata.role` claim. Do not let a normal client update its own reviewer role.

The Edge Function supports two actions: scanner analysis (including supported media) and chat. Gemini media uploads are limited to 8 MB by the current backend.

> The deployed Edge Function source and exact SQL migration scripts are not currently included in this repository, so a fresh Supabase project needs those backend assets to be provisioned separately before Gemini and live review features will work.

## Deploy to GitHub Pages

The current site is published from the repository's `main` branch using GitHub Pages.

1. Push the frontend changes to `main`.
2. In the repository's **Settings → Pages**, ensure Pages is configured for the intended source.
3. Wait for the Pages deployment workflow to finish.
4. Open https://shivamfr17.github.io/hackathonnew/ and refresh the page.

Because the frontend is static, no npm install or build command is required for the current repository.

---

## Important limitations

ScamShield is a prototype for awareness and education. It does not:

- Visit links, follow redirects or query a live phishing/reputation database.
- Inspect file contents for malware or replace antivirus software.
- Prove that an image, video or voice recording is genuine or AI-generated.
- Verify a sender's identity, contact a bank or submit a police complaint for the user.
- Search police records, telecom records or an external threat-intelligence network.

Local scores are heuristic indicators, and Gemini can produce incorrect or incomplete answers. Always verify through an organisation's official website, app or phone number. For suspected financial cyber fraud in India, contact your bank immediately, call **1930**, and report at [cybercrime.gov.in](https://cybercrime.gov.in/).

---

## Project links

- **Live site:** https://shivamfr17.github.io/hackathonnew/
- **GitHub repository:** https://github.com/shivamfr17/hackathonnew
- **Cybercrime reporting portal:** https://cybercrime.gov.in/

## Acknowledgements

Built with HTML, CSS and JavaScript, powered by Supabase and Google Gemini, with Tesseract.js and jsQR for browser-side extraction and decoding.
