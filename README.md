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

### 4. Learn and Get Help

- **Learn:** short cyber-safety lessons and a quick safety quiz.
- **Get Help:** step-by-step guidance for common situations such as lost money, sharing an OTP/PIN, clicking a suspicious link, installing an unknown app or a hacked account. It links to India's cybercrime helpline **1930** and [cybercrime.gov.in](https://cybercrime.gov.in/).

The header offers English, Hindi, Marathi, Bengali, Tamil, Telugu, Gujarati, Kannada, Malayalam and Punjabi. Gemini requests use the selected language. On mobile, the navigation is collapsed into a Menu control; on the homepage, the hero buttons provide the main actions.

---

## How it was built

ScamShield was built as a lightweight static web application. The frontend is a single `index.html` file containing the page markup, responsive CSS and browser JavaScript. There is no React, Vite, Node.js build step or package installation required to serve the current frontend.

### Technology stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure, scanner forms, dialogs and workspaces |
| CSS3 | Responsive layout, components, scanner states and visual theme |
| Vanilla JavaScript | Page routing, local rule checks, validation, scanner interactions and UI updates |
| Supabase JavaScript client v2 | Browser connection to Supabase |
| Supabase Auth | Google OAuth sign-in and session handling |
| Supabase Postgres + Row Level Security (RLS) | Authenticated user profiles; legacy scan-history data from the earlier version remains stored but is no longer used by the current frontend |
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

The connected project contains the following public tables. The current frontend actively uses the profile table; the other tables are retained from earlier versions:

| Table | Purpose |
| --- | --- |
| `profiles` | User display name and avatar details linked to the authenticated Supabase user |
| `scan_history` | Legacy scan-summary table. The cleaned frontend no longer writes new scan summaries or displays a history screen; existing rows are preserved. |
| `review_requests` | Legacy table from the retired Defence Centre. The current frontend no longer submits or displays review requests; existing rows are preserved. |

Row Level Security is enabled on the Supabase tables. Profile access is restricted to the authenticated user. The legacy `scan_history` and `review_requests` tables and their existing policies are left untouched; the cleaned website no longer exposes their former screens or client workflows.

**Data handling:**
- The current frontend does not save new scan-history records. Any earlier rows in the legacy `scan_history` table remain in Supabase and are not deleted by this cleanup.
- Existing rows in the legacy `review_requests` table are also preserved. The current frontend no longer creates or manages review requests.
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
2. Create the `profiles` table with its required columns and RLS policies. The legacy `scan_history` and `review_requests` tables are not required by the cleaned frontend.
3. Deploy a Supabase Edge Function named `scamshield-gemini` with JWT verification enabled.
4. Add `GEMINI_API_KEY` as a **Supabase Function Secret**. Never put this secret in `index.html`, GitHub or a public README.
5. Set the Edge Function CORS allow-list to your website origin.

The Edge Function supports two actions: scanner analysis (including supported media) and chat. Gemini media uploads are limited to 8 MB by the current backend.

> The deployed Edge Function source and exact SQL migration scripts are not currently included in this repository, so a fresh Supabase project needs those backend assets to be provisioned separately before Gemini features will work.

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
