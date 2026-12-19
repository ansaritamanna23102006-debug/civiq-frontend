# Perspective Prism Frontend (`civiq-frontend`)

Next.js 15 App Router frontend for **Perspective Prism — India Awareness & Intelligence Platform**.

## Dependency & Security Baseline

- **Runtime**: Next.js `15.5.31` with React `19.3.1` and React DOM `19.3.1`
- **PostCSS security resolution**: `package.json` enforces `"overrides": { "postcss": "^8.5.23" }` (resolved to `8.5.35`) so `npm audit` and `npm audit --omit=dev` report `0` vulnerabilities without a forced major jump to Next.js 16.
- **Future Next.js 16 migration plan** (optional when ready to upgrade major version):
  1. React `19.3.1` already satisfies `next@16` (`^19.0.0`).
  2. Test `next@16.x` in a branch with `next.config.mjs` (`images.qualities: [75, 100]` is already configured for Next 16's strict quality allowlist).
  3. Verify dynamic route `useParams()`, static prerendering, and all Playwright checks before removing the `postcss` override.

## Hosting & Environment Configuration (Vercel)

1. Connect the `frontend/` root directory on Vercel (`vercel.json` specifies `"framework": "nextjs"` and security response headers).
2. Configure **Environment Variables** in Vercel Project Settings (**Production** and **Preview**):
   - `NEXT_PUBLIC_API_BASE_URL=https://<your-civiq-backend-domain>/api/v1` (see `.env.production.example`).
   - Do **not** set `localhost` in production or preview; `src/lib/apiClient.js` rejects missing `NEXT_PUBLIC_API_BASE_URL` with `CONFIG_ERROR` when `NODE_ENV === "production"`.
   - Keep real `.env.local` / `.env.production` untracked (ignored by `.gitignore`).
3. Configure **Backend CORS**:
   - Set `CLIENT_URL` on Render (`backend/render.yaml`) to the exact Vercel `https://` frontend origin(s), comma-separated (never `*`).

## Authentication Token Handling Note

- Current implementation (`src/lib/authStorage.js`) stores JWT access tokens in browser storage (`localStorage` when "Remember me" is enabled, otherwise `sessionStorage`) and attaches `Authorization: Bearer <token>` headers cross-origin from `src/lib/apiClient.js`.
- This works cleanly across separate Vercel (frontend) and Render (backend) domains, provided XSS defenses are strictly preserved.
- Before long-term production hardening, consider migrating to backend-issued `HttpOnly; Secure; SameSite=None` (or same-site proxy `/api/...`) cookies paired with CSRF protection.

## External Civic Data Scaling & Attribution (Backend Reference)

### Cache & Rate Limiting Options (`indiaElections.client.js` & `myneta.service.js`)

- **Option A — Single Backend Instance (Current Implementation)**:
  - Uses process-local `Map` query caching (`EXTERNAL_CACHE_TTL_SECONDS=3600`, `EXTERNAL_STALE_TTL_SECONDS=86400`) and a process-local 60s sliding window capped at `45` upstream requests/min (`MAX_UPSTREAM_REQUESTS_PER_WINDOW = 45`) safely below India Elections' documented `60 req/min/IP` limit.
  - Suitable for a single Render web service instance (`backend/render.yaml`).
- **Option B — Multi-Instance Horizontal Scaling (Planned Architecture)**:
  - If scaling `civiq-backend` to multiple instances, replace process-local `Map` caching and sliding-window counters with a shared **Redis** cache + distributed sliding-window rate limiter across all replicas so total upstream traffic remains `<= 45` (strictly `< 60`) requests/min/IP, alongside a shared `express-rate-limit` Redis store.

### Data Provider Attribution & Licensing Status

- **India Elections (`https://indiaelections.org`)**: Documented `CC-BY-4.0` license (`x-api-license: CC-BY-4.0`, OpenAPI 1.1.0, `60 req/min/IP`); attribution links (`https://indiaelections.org` and record `page_url`) are preserved in API responses and UI panels.
- **MyNeta Election Affidavit Mirror (`https://nish.space/my_neta`)**: Public mirror of candidate self-declared election affidavits with no verified API license header, Terms of Service endpoint, or formal SLA. Displayed strictly with the disclaimer *"Declared in election affidavit; not a conviction."* Do not treat unverified mirror endpoints as an unrestricted commercial SLA.
