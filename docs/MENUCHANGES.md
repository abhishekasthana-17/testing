Beam Menu Update 

Purpose
- Replace unreliable Strapi-driven navbar locally with a static menu that matches Beam’s structure.
- Ensure the first top-level item label is “Beam Wallet”.

What I Changed
- Implemented a static fallback menu in `frontend/src/components/NavBar/NavBar.jsx`.
- Enabled static nav in development via `VITE_DISABLE_STRAPI_NAV=true` in `frontend/.env.local`.
- Verified the UI in the running dev server and adjusted the label to “Beam Wallet”.

Files Touched
- `frontend/src/components/NavBar/NavBar.jsx`
  - Replaced `fallbackNavItems` with the desired structure.
  - Set `externalPath` for external links (Blog, Beam Shop) to open in a new tab.
  - Updated top-level label from “Beam” to “Beam Wallet”.
- `frontend/.env.local`
  - Added `VITE_DISABLE_STRAPI_NAV=true`.

Static Menu Structure (paths I used)
- Beam Wallet
  - `/about-us`
  - `/news`
  - Blog (external): `https://www.blog.beamwallet.com/`
  - `/help`
  - `/careers`
- Projects
  - `/for-investors`
  - `/beam-token-info`
  - `/buy-token`
  - For Technology Partners
    - `/technology-partners/role`
    - `/technology-partners/banks`
    - `/technology-partners/software-partners`
    - `/technology-partners/visionary-developers`
  - `/local-partners`
  - `/commercial-agents`
- For Consumers
  - `/for-consumers/pay-in-store`
  - `/for-consumers/pay-online`
- Business Opportunities
  - `/business-opportunities/affiliate-program`
  - `/business-opportunities/agents`
- Beam Shop (external): `https://shop.beamwallet.com`

Dev Setup
- In `frontend/.env.local`, ensure:
  - `VITE_API_URL=http://localhost:3001`
  - `VITE_CONSENT_LOG_URL=http://localhost:3001/api/log-consent`
  - `VITE_DISABLE_STRAPI_NAV=true` (forces static menu)
- Start the dev server:
  - `npm run dev`
  - Open the printed URL (e.g., `http://localhost:5176/`).

Switch Back to Strapi Navigation
- In `frontend/.env.local`, set `VITE_DISABLE_STRAPI_NAV=false` or remove it.
- If using Strapi Navigation plugin, ensure:
  - `VITE_USE_STRAPI_NAV_PLUGIN=true` (see `frontend/.env.production` as reference)
  - `VITE_STRAPI_URL` points to Strapi (e.g., `http://localhost:1337`).
- Restart the dev server.

Verification
- Open the site and confirm the nav shows:
  - Top-level: `Beam Wallet`, `Projects`, `For Consumers`, `Business Opportunities`, `Beam Shop`.
  - Submenus as listed above.
- GTM/Strapi errors in console during local dev can be ignored—they don’t affect static nav rendering.

How I Chose and What I Changed (Code Details)
- Why static: Strapi calls for navigation, footer, and pages were failing locally (CORS/network), and GTM was blocked (`net::ERR_BLOCKED_BY_ORB`). To keep development moving, I used the built-in static fallback controlled by `VITE_DISABLE_STRAPI_NAV`.
- Env flags used:
  - In `frontend/.env.local`, I set `VITE_DISABLE_STRAPI_NAV=true` to force static nav.
  - Production still uses Strapi (`frontend/.env.production` has `VITE_USE_STRAPI_NAV_PLUGIN=true`), so this change is dev-only.
- Code path edited:
  - File: `frontend/src/components/NavBar/NavBar.jsx`
  - Section: the `fallbackNavItems` array (static menu data).
- Exact edits:
  - Top-level label change:
    - Before: `title: "Beam"`
    - After: `title: "Beam Wallet"`
  - External links:
    - Used `type: "EXTERNAL"` with `externalPath` (e.g., Blog, Beam Shop) so they open in a new tab.
  - Internal links:
    - Used `type: "INTERNAL"` with `path` that starts with `/` to match our router.
  - Projects → For Technology Partners submenu:
    - Added four items: Role, Banks, Software Partners, Visionary Developers with clear nested paths under `/technology-partners/...`.
- Example items used:
  - Beam Shop (external): `{ id: 500, title: "Beam Shop", type: "EXTERNAL", externalPath: "https://shop.beamwallet.com" }`
  - Pay in Store (internal): `{ id: 301, title: "Pay in Store", type: "INTERNAL", path: "/for-consumers/pay-in-store" }`
- No backend changes:
  - I did not modify any files in `backend-beam/`. Only the frontend static menu and dev env variables were touched.

Reproduce My Changes Quickly
1) Edit `frontend/src/components/NavBar/NavBar.jsx` and update `fallbackNavItems` to your desired structure.
2) In `frontend/.env.local`, set `VITE_DISABLE_STRAPI_NAV=true`.
3) Run `npm run dev` and open the printed URL (e.g., `http://localhost:5176/`).
4) Confirm the nav renders with “Beam Wallet” and the expected submenus.



