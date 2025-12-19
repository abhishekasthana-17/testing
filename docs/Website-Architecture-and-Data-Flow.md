# Beam Wallet Website — Architecture and Data Flow

## Overview
- Monorepo contains three main systems:
  - `frontend/` React (Vite) web app — renders UI, fetches CMS content, submits forms.
  - `Beam-CMS/` Strapi CMS — stores navigation, pages, footer; serves public JSON APIs.
  - `backend-beam/` Secure API — receives form submissions, sends notifications via Postmark, logs rows to Google Sheets.

## High-Level Data Responsibilities
- CMS data (navigation, pages, footer) is stored in Strapi’s database.
- User-submitted form data is NOT stored in an app database; it is:
  - Emailed to relevant recipients via Postmark.
  - Appended as rows to Google Sheets using a service account.
  - Optionally forwarded to a Google Apps Script Web App (fallback/alternative path).

## Strapi CMS (Beam-CMS/)
- Content types and routes:
  - `navigation` → public route `GET /api/navigation/menu` (`auth: false`).
  - `page` and `dynamic-page` → standard Strapi collection routes (`GET /api/page`, `GET /api/dynamic-page`).
  - `footer` → `GET /api/footer` with `populate=*` used in the frontend.
- Where content is stored:
  - Dev default uses SQLite at `Beam-CMS/.tmp/data.db`.
  - Production can use Postgres via `DATABASE_URL`; configured in `Beam-CMS/config/database.js`.
- Access from frontend:
  - Base URL: `VITE_STRAPI_URL` (e.g., `http://localhost:1337`).
  - Authorization: `VITE_STRAPI_API_TOKEN` for protected endpoints.
  - Frontend service: `frontend/src/utils/strapiService.js`.
    - `getNavigation()` tries `GET {STRAPI_URL}/api/navigation/menu` first; falls back to plugin or slug-based read.
    - `getContent(contentType, identifier)` fetches pages with deep `populate` and filters by `slug` then `title`.
    - `getFooter()` fetches `GET {STRAPI_URL}/api/footer?populate=*` and caches in `sessionStorage`.
  - Caching: `sessionStorage` keys `strapi_navigation`, `strapi_footer`.

## Secure API (backend-beam/)
- Purpose: handle all public form submissions, enforce validation, email staff/users, and log to Google Sheets.
- Entry point: `backend-beam/server.js` mounts `routes/index.js` under `/api`.
- Routing strategy:
  - Auto-mounts controllers at `/api/<name>` based on files in `controllers/`.
  - Adds aliases to match frontend paths exactly (e.g., `/api/os-installation`, `/api/local-partner`).
- Endpoints and flows:
  - `POST /api/contact` → `contactController.submitContactForm`
    - Validates, maps subject to destination email, sends HTML email to team and confirmation email to user.
    - Appends row to Google Sheets via `addContactToGoogleSheet()`.
  - `POST /api/investor` → `investorController.handleInvestorForm`
    - Validates required fields; sends notification email; appends row via `addInvestorToGoogleSheet()`.
  - `POST /api/careerapplication` and `POST /api/career-apply` → `careerApplicationController.handleCareerApplication`
    - Validates required fields; sends notification email; appends row via `addCareerApplicationToGoogleSheet()`.
    - File uploads for CV/cover letter handled on `/api/apply` with `multer` in-memory; modal and page both post JSON to `/careerapplication`.
  - `POST /api/local-partner` → `localPartnerController.handleLpSubmission`
    - Validates fields and terms; sends notification email; appends row via `addLocalPartnerToGoogleSheet()`.
  - `POST /api/technology-partnerships` → `localPartnerController.technologyPartnershipSubmission`
    - Same pattern as local partner, different recipient; logs rows to Sheets.
  - `POST /api/installation` → `lsInstallationController.handleLsSubmission`
    - Validates, emails, logs via `addLsInstallationToGoogleSheet()`.
  - `POST /api/os-installation` → `osInstallationController.handleOsSubmission`
    - Validates, emails, logs via `addOsInstallationToGoogleSheet()`.
  - `POST /api/newsletter/subscribe` → `newsletterController.subscribe`
    - Validates email, appends row via `addNewsletterToGoogleSheet()`.
  - `POST /api/help-center` → `helpCenterController.handleHelpCenterSubmission`
    - Validates and appends row via `addHelpCenterToGoogleSheet()`.
- External integrations:
  - Postmark (email): configured in `backend-beam/config/config.js` and used by `services/emailService.js`.
  - Google Sheets: `services/googleSheetsService.js` uses service account credentials; sheet IDs/ranges configurable via env.
  - Optional Google Apps Script Web App: `GOOGLE_APPS_SCRIPT_WEBAPP_URL` for fallback posting.
  - AWS S3: present but consent logging is disabled; no current persistence to S3.

### Backend environment and storage destinations
- Server/runtime
  - `PORT`: API server port (default `3001`).
  - `FRONTEND_URL`: extra CORS-allowed origin appended to defaults.
  - `FAST_DEV`: when `true`, short-circuits long external calls in career application.
  - `EMAIL_SOFT_FAIL`: when `true`, email service returns soft-fail on DNS issues.

- Email (Postmark)
  - `POSTMARK_API_KEY`: required to send emails via Postmark API.
  - Message stream, sender, recipients configured in `config/config.js` (env overrides where available):
    - `applicationEmailTo`, `careerApplicationEmailTo`, `investorEmailTo`, `localPartnerEmailTo`, `technologyPartnershipsEmailTo`, `lsInstallationEmailTo`, `osInstallationEmailTo`.
    - Static sender defaults (`fromEmail`, `replyEmail`) in config.

- Google Sheets storage
  - Credentials: `GOOGLE_SERVICE_ACCOUNT_JSON` (path, JSON string, or base64-encoded JSON).
  - Spreadsheet: `GOOGLE_SHEETS_SPREADSHEET_ID` (defaults to the shared ID if not set).
  - Per-form ranges (with sensible defaults):
    - `GOOGLE_SHEETS_CAREER_RANGE` → default `Career!A:L`.
    - `GOOGLE_SHEETS_LP_RANGE` → default `LP!A:M`.
    - `GOOGLE_SHEETS_INVESTOR_RANGE` → default `Investors!A:N`.
    - `GOOGLE_SHEETS_CONTACT_RANGE` → default `Contact!A:J`.
    - `GOOGLE_SHEETS_LS_INSTALLATION_RANGE` → default `Installation!A:R`.
    - `GOOGLE_SHEETS_OS_INSTALLATION_RANGE` → default `Installation!A:AF`.
    - `GOOGLE_SHEETS_HELP_CENTER_RANGE` → default `Help Center!A:G`.
    - `GOOGLE_SHEETS_RANGE` → used by newsletter fallback when generic range is provided.
  - Apps Script fallback: `GOOGLE_APPS_SCRIPT_WEBAPP_URL` (optional, posts JSON to a Web App that writes to Sheets).

- AWS S3 (consent logging disabled)
  - `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_S3_REGION`, `S3_CONSENT_BUCKET` present; current controllers do not persist to S3.

- Newsletter behavior
  - `NEWSLETTER_FALLBACK_MODE`: when `true`, attempts Apps Script forwarding via `pushNewsletterFallback`.

### Google Sheets — Spreadsheet ID and Tabs
- Spreadsheet ID
  - `GOOGLE_SHEETS_SPREADSHEET_ID`: `1JNNj9gv3CSIlCkkthdbffmginbrd_cVQpcKCAzrQrc8`
  - Spreadsheet URL: `https://docs.google.com/spreadsheets/d/1JNNj9gv3CSIlCkkthdbffmginbrd_cVQpcKCAzrQrc8/edit`
- Tabs and ranges (defaults; can be overridden via env):
  - Career Applications → sheet `Career`, range `A:L` (`GOOGLE_SHEETS_CAREER_RANGE`)
  - Local Partner → sheet `LP`, range `A:M` (`GOOGLE_SHEETS_LP_RANGE`)
  - Investor → sheet `Investors`, range `A:N` (`GOOGLE_SHEETS_INVESTOR_RANGE`)
  - Contact → sheet `Contact`, range `A:J` (`GOOGLE_SHEETS_CONTACT_RANGE`)
  - LS Installation → sheet `Installation`, range `A:R` (`GOOGLE_SHEETS_LS_INSTALLATION_RANGE`)
  - OS Installation → sheet `Installation`, range `A:AF` (`GOOGLE_SHEETS_OS_INSTALLATION_RANGE`)
  - Help Center → sheet `Help Center`, range `A:G` (`GOOGLE_SHEETS_HELP_CENTER_RANGE`)
  - Newsletter (generic) → sheet `Folha1`, range `A:B` (`GOOGLE_SHEETS_RANGE`)

## Frontend (frontend/)
- Strapi content usage:
  - Navigation: `NavBar.jsx` calls `getNavigation()`; transforms items (only WRAPPER groups + external "Beam Shop").
  - Footer: `StrapiFooter.jsx` calls `getFooter()`; shows newsletter form that posts to Secure API.
  - Dynamic/Static pages: `StrapiPage.jsx`, `StrapiAboutPage.jsx` fetch content via `getContent()`.
- Form submissions (Secure API base comes from `VITE_API_URL`):
  - `CareerApplicationForm.jsx` and `ApplyPage.jsx` → `POST /api/careerapplication`.
  - `ApplyModal.jsx` → `POST /api/careerapplication`.
  - `InvestorsForm.jsx` → `POST /api/investor`.
  - `ContactPage.jsx` → `POST /api/contact`.
  - `LpForm.jsx` → `POST /api/local-partner`.
  - `LsInstallationForm.jsx` → `POST /api/installation`.
  - `OsInstallationForm.jsx` → `POST /api/os-installation`.
  - `StrapiFooter.jsx` newsletter → `POST /api/newsletter/subscribe`.
- API helpers:
  - `src/utils/api.js` normalizes `VITE_API_URL` and constructs `apiUrl('/path')` as `{API_BASE}/api/<path>` with deduping.
- Environment:
  - `VITE_STRAPI_URL`, `VITE_STRAPI_API_TOKEN`, `VITE_USE_STRAPI_NAV_PLUGIN`, `VITE_STRAPI_NAV_SLUG`, `VITE_API_URL`, `VITE_NEWSLETTER_API_URL`.

## Where Data Is Stored
- CMS content: Strapi DB (`SQLite` in dev at `Beam-CMS/.tmp/data.db`, `Postgres` in prod via `DATABASE_URL`).
- User forms: Google Sheets rows per form type; emails sent via Postmark; no relational DB storage in `backend-beam`.
- Cache: Browser `sessionStorage` for navigation/footer.
- Files: Uploaded resume/cover letter handled in-memory and forwarded via email; not persisted to disk/S3 by default.

## Dev and Production
- Run locally:
  - Strapi: `cd Beam-CMS && npm run start` → `http://localhost:1337`.
  - Frontend: `cd frontend && npm run dev` → `http://localhost:5173`.
  - Secure API: `cd backend-beam && npm start` → defaults to `http://localhost:3001`.
- Configure environment:
  - Frontend `.env`: set `VITE_STRAPI_URL`, `VITE_STRAPI_API_TOKEN`, `VITE_API_URL`.
  - Backend `.env`: provide Postmark keys, Google Sheets service account JSON or path, spreadsheet/range IDs, CORS origins.
  - Strapi `.env`: DB client (`sqlite` or `postgres`) and credentials for production.
- Common local issues:
  - `401 Unauthorized` from `getFooter` if `VITE_STRAPI_API_TOKEN` is invalid or role permissions not set.
  - External scripts (e.g., GTM) blocked by browser privacy features (`ERR_BLOCKED_BY_ORB`); unrelated to backend.

## Security and Privacy
- CORS: `backend-beam/config/config.js` whitelists allowed origins; update `FRONTEND_URL` when deploying new hosts.
- PII in forms: sent by email and stored in Google Sheets; ensure access is restricted and Sheets are protected.
- Consent/terms fields:
  - Career applications require `termsAgreed` and `consentGiven` (validated server-side).
  - Contact form logs `termsAgreed`; consent logging to S3 is disabled.

## Key Files Reference
- Frontend services: `frontend/src/utils/strapiService.js`, `frontend/src/utils/api.js`.
- Form components/pages: see `frontend/src/pages/*` and `frontend/src/components/*` listed above.
- Secure API routes: `backend-beam/routes/index.js` plus specific `*Routes.js` aliases.
- Secure API controllers: `backend-beam/controllers/*.js`.
- Email service: `backend-beam/services/emailService.js` (Postmark).
- Google Sheets service: `backend-beam/services/googleSheetsService.js`.
- Strapi routes: `Beam-CMS/src/api/*/routes/*.js`.

## Future Improvements
- Persist form submissions in a dedicated database for audit history.
- Add authentication for CMS read routes beyond public `navigation/menu` if needed.
- Implement rate limiting and reCAPTCHA on public forms.
- Centralize validation schemas shared between frontend and backend.