# Fall Line

A one-person life app for Zoe's DC fall (Aug 23 – Dec 4, 2026). Phase 1 —
**Do Something**: the "what do I do right now" engine, the bucket list, and
the neighborhood map, styled as a transit departures board.

Content lives in the data layer: `src/data/seed.json` (the 73 original
hand-written DC activities — untouched) plus `src/data/expansion.ts`
(a curated pool of ~270 more real venues, parks, restaurants, and annual
events in a compact row format). ~350 activities total. Content edits
never require touching components. Annual events carry their real months
and "check dates" notes since dates shift year to year.

## Run it

```sh
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

## What's in Phase 1

- **Now** — four one-tap filters (who / time / temperature / budget) →
  a shuffled trio spotlighted at the top, with the full matching list
  below. Temperature auto-detects from Open-Meteo (≥68 warm · 48–67
  chilly · <48 cold) and is always overridable. Tap a departure for the
  detail sheet: cost, how to get there from home, hours to budget, the
  note, "Open in Maps," website, favorite / priority / done toggles.
  Day-trip / weekend-trip surface the standing routes out of the city
  (Shenandoah, NYC, Charleston, Atlanta).
- **List** — every activity as a bucket list grouped by category, checkable,
  with a progress bar and all / free / not-yet / done / ★ favorites /
  ⚑ priority filters. Persists in `localStorage` behind a typed wrapper
  (`src/lib/storage.ts`).
- **Map** — neighborhoods pinned (not venues), sized by activity count,
  home turf in amber. Tap a pin to see what's there. "Open in Maps" uses a
  Google Maps search URL so directions start from wherever you are.

Installable PWA: on Android Chrome, ⋮ → *Add to home screen*. Works
offline after first load (map tiles and weather cache at runtime).

## Build & deploy

```sh
npm run build      # type-check + production build to dist/
npm run preview    # serve the production build locally
```

**Live deploy:** GitHub Pages, automatic. Every push to the deploy branch
rebuilds and republishes via `.github/workflows/deploy.yml` — the
one-command redeploy is `git push`. The site lives at
<https://ztaratsas-ops.github.io/GT-DC/>.

Any other static host also works — `dist/` is the whole app, built with a
relative base, and routing is hash-based so no redirect rules are needed.
(`npm run deploy` is wired for Netlify if you ever prefer it; first run:
`npx netlify-cli login` + `npx netlify-cli init`.)

`npm run icons` regenerates the PWA icons (`scripts/make-icons.mjs`).

## Capitol Girl (separate app)

`public/capitol-girl/` is Zoe's 2027 planner, a separate installable PWA that
ships with this site at <https://ztaratsas-ops.github.io/GT-DC/capitol-girl/>.
It is plain HTML/CSS/JS (no build step), has its own manifest and service
worker, and stores everything in `localStorage` on the phone (backup and
restore live in Coach > Settings). Fall Line's Workbox config ignores that
folder so the two apps don't fight over offline caching.

## Meal Prep (separate app)

`public/meal-prep/` is a kitchen checklist, weekly planner, grocery list and
recipe box, a separate installable PWA that ships with this site at
<https://ztaratsas-ops.github.io/GT-DC/meal-prep/>. Plain HTML/CSS/JS, no build
step. `data.js` is the checklist, `recipes.js` the built-in recipes. Data lives
in `localStorage` and syncs through Zoe's own Google Sheet
(`sync/Code.gs.txt`, steps in `setup.html`). No personal data in this repo.

## Later phases

Phase 2 (My Week), 3 (Food), 4 (People & Jobs), 5 (Google Calendar sync),
6 (Multi-city + Settings) per the build brief. The seed already carries
their data (`weeklyRhythm`, `recipeLibrary`, `careerTracker`, `datedEvents`,
`cities`).
