# Copilot Instructions — DevFest Cerrado site

Next.js (Pages Router) + TypeScript site for the DevFest Cerrado event, exported
statically and deployed to Firebase Hosting (with Vercel Analytics/Speed
Insights also wired in).

## Commands

- `npm run dev` — start dev server at http://localhost:3000
- `npm run build` — `next build`
- `npm run lint` — `next lint` (config: `eslint-config-next` via `src/.eslintrc.json`, extends `next/core-web-vitals`)
- `npm run export` — static export to `out/`
- `npm run build_export` — build + export + copy `out/index.html` into `functions/` (used before Firebase deploy)
- `npm run deploy_staging` / `npm run deploy_prod` — build/export then `firebase deploy --only hosting` against the `default`/`production` Firebase project alias
- No test suite exists in this repo — do not add test tooling unless asked.
- Node version is pinned via `.nvmrc` (18).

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
- **Unused/legacy data-fetching layer**: `src/front-features/*` (client
  fetchers calling `/api/v1/...`), `src/back-features/*` (Firestore CRUD via
  `firebase-admin`), and `src/pages/api/v1/*` (API routes wiring the two
  together) still exist and are imported in a couple of pages but the actual
  rendered data comes from the static `src/hooks/*` files instead. Only touch
  this Firestore-backed path if the task explicitly involves the admin/API
  layer or Firebase persistence.
- `src/utils/db/index.ts` initializes `firebase-admin` from the
  `FIREBASE_SERVICE_ACCOUNT` env var (JSON service account) — required only
  by the `back-features`/`api/v1` code path.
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

- Firebase Hosting config in `firebase.json` serves from `./src` and also
  defines a `functions` codebase (predeploy lint/build), though no
  `functions/` directory currently exists in the repo — the
  `copy_root`/`build_export` scripts assume it will be created before
  `deploy:functions` is run.
- `.github/workflows/firebase-hosting-merge.yml` auto-deploys to Firebase
  Hosting (project `iwdcerrado-2023`) on push to branch `y`.
