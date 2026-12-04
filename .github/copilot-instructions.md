# Copilot Instructions — DevFest Cerrado site

Next.js (Pages Router) + TypeScript site for the DevFest Cerrado event, exported
statically and deployed to Vercel through GitHub Actions (with Vercel
Analytics/Speed Insights also wired in).

## Commands

- `npm run dev` — start dev server at http://localhost:3000
- `npm run build` — `next build`
- `npm run lint` — `next lint` (config: `eslint-config-next` via `src/.eslintrc.json`, extends `next/core-web-vitals`)
- `npm run export` — static export to `out/`
- `npm run build_export` — build and generate the static site in `out/`
- GitHub Actions syncs Google Sheets and deploys changed content to Vercel via the Vercel CLI.
- No test suite exists in this repo — do not add test tooling unless asked.
- Node version is pinned via `.nvmrc` (22).

## Architecture

- **Pages Router** under `src/pages/`. Path aliases resolve from `src/` (see
  `tsconfig.json` `baseUrl`), so imports like `components/...`, `models/...`,
  `hooks/...`, `helpers/...` are relative to `src/`, mixed with relative
  (`../..`) imports in the same files — follow whichever style is already used
  in the file you're editing.
- **Static export with a fixed route map**: `next.config.js` defines
  `exportPathMap` explicitly (`/`, `/home`, `/sponsors`, `/speakers`,
  `/campaigns`). Any new top-level page that needs to be included in the
  static export must be added there too.
- **Images**: a custom Akamai image loader (`akamai-loader.js`) is configured
  in `next.config.js` (`images.loader: "custom"`). Firebase Storage domain
  (`firebasestorage.googleapis.com`) is allow-listed for images.
- **Content data is currently hardcoded, not fetched.** Despite the layered
  names, the pages (`speakers.tsx`, `sponsors.tsx`, `mentorias.tsx`, `index.tsx`)
  import static arrays/objects directly from `src/hooks/useSpeakers.ts`,
  `src/hooks/useSchedule.ts`, `src/hooks/useSponsors.ts` — these are plain
  data files (speaker list, schedule grid, sponsor tiers), not React hooks.
  When asked to add/update a speaker, schedule slot, or sponsor, edit these
  data files directly (large blocks of commented-out past-year entries are
  intentionally kept as templates — follow that shape when adding new
  entries).
- The previous Firestore-backed API and Firebase Admin layer were removed for
  static export. Speakers and schedule are synchronized from Google Sheets at
  build time; don't reintroduce a server-side data layer unless requested.
- `src/helpers/config.ts` holds the current event's display config (name,
  date, registration URL, place) consumed across components — update this
  when the event details change for a new edition.
- `src/models/*.ts` are the shared TypeScript interfaces (`Speaker`,
  `Schedule`, `Sponsor`, `SponsorLevel`, `Ticket`, `TicketBatch`) used to type
  both the static data files and the components that render them.
- Components live under `src/components/<section-name>/` as a
  `*.tsx` + co-located `*.module.css` (CSS Modules) pair; sections composed
  into `src/pages/index.tsx` in page order (header, main, speakers, schedule,
  sponsors, tickets, location, certification, album, footer).
- `src/layouts/base-layout.tsx` wraps page content (navbar/footer); admin
  layout/pages are stubbed out (non-functional placeholders).

## Deployment

- `.github/workflows/deploy-vercel.yml` syncs content and deploys previews from
  feature branches and production from branch `y` or scheduled runs. Configure
  `GOOGLE_SERVICE_ACCOUNT_JSON`, `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and
  `VERCEL_PROJECT_ID` as GitHub Actions secrets.
