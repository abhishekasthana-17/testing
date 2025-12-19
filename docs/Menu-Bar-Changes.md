**Summary**
- Migrated the menu bar to fetch from Strapi Navigation via `VITE_STRAPI_URL`, with consistent auth, corrected configuration, and a dev/prod-aware caching strategy.

**What Changed**
- Always attach `Authorization: Bearer <token>` when a token exists in `frontend/src/utils/strapiService.js`.
- Enforce auth when required: if `VITE_STRAPI_REQUIRE_AUTH=true` and no token is set, requests throw early to avoid unauthenticated fallbacks.
- Corrected `VITE_STRAPI_NAV_ID` to the actual Navigation tree ID, preventing `404/403` from `navigation/render`.
- Dev-only cache bypass for navigation/footer:
  - Disabled `sessionStorage` caching when `VITE_DISABLE_NAV_CACHE=true`.
  - Navigation and footer are re-fetched on reload so Strapi edits reflect immediately in development.
- Environment updates:
  - `frontend/.env`: set `VITE_DISABLE_NAV_CACHE=true`, fixed `VITE_STRAPI_NAV_ID`.
  - `frontend/.env.production`: set `VITE_DISABLE_NAV_CACHE=false`, fixed `VITE_STRAPI_NAV_ID`.
- Restarted the dev server so Vite picks up updated env vars.

**Approach**
- API-first menu: fetch the navigation from Strapi Navigation plugin (`/api/navigation/render/<NAV_ID>`), not hardcoded frontend lists.
- Consistent authentication: use a single source of truth for `Authorization` header driven by `VITE_STRAPI_API_TOKEN`.
- Deterministic caching:
  - Development prioritizes immediacy (no cache) to speed iteration.
  - Production enables cache (via `sessionStorage`) for fewer network calls and faster page loads.
- Environment-driven configuration makes the integration portable across cloud (Strapi Cloud) and custom deployments.

**Files Touched**
- `frontend/src/utils/strapiService.js`
  - Always include `Authorization` header if token exists.
  - Add dev-only cache bypass for `getNavigation` and `getFooter`.
  - Throw an error if auth is required but no token is provided.
- `frontend/.env`
  - `VITE_STRAPI_URL=<base-url>` (no `/admin`).
  - `VITE_STRAPI_API_TOKEN=<token>`.
  - `VITE_STRAPI_NAV_ID=<id>`.
  - `VITE_DISABLE_NAV_CACHE=true`.
- `frontend/.env.production`
  - Mirror variables with `VITE_DISABLE_NAV_CACHE=false` to enable caching in production.

**Verification Steps**
- Restart dev server and open the site.
- In DevTools Network:
  - Confirm requests go to `VITE_STRAPI_URL` (base URL only, no `/admin`).
  - Confirm `Authorization` header is present when `VITE_STRAPI_API_TOKEN` is set.
  - Check `GET /api/navigation/render/<NAV_ID>` returns `200` with updated items.
- Edit the menu in Strapi and reload the page; changes should reflect with dev cache disabled.

**Operational Notes**
- Ensure Strapi CORS allow-list includes the frontend origin.
- The Strapi base URL must exclude `/admin`; `/admin` is only for the dashboard UI.
- If `navigation/render` returns `403/404`, verify:
  - `VITE_STRAPI_NAV_ID` is the correct tree.
  - The Navigation plugin is installed and the route is enabled.
  - Roles & Permissions allow the public API read for navigation (or use an API token).

**Environment Variables (Reference)**
- `VITE_STRAPI_URL` — Base API URL, e.g., `https://fortunate-flower-1807835526.strapiapp.com`.
- `VITE_STRAPI_API_TOKEN` — Strapi read token for frontend.
- `VITE_STRAPI_NAV_ID` — Navigation tree ID used by `navigation/render`.
- `VITE_DISABLE_NAV_CACHE` — `true` in dev, `false` in production.
- `VITE_STRAPI_REQUIRE_AUTH` — When `true`, fail fast if token is missing.

**Why This Improves The Menu**
- Consistency: Always-authenticated requests prevent accidental fallback to outdated static content.
- Reliability: Correct IDs and early errors surface configuration issues immediately.
- Developer Experience: No-cache in dev makes edits visible without clearing `sessionStorage`.
- Performance: Caching in production reduces latency and network calls.