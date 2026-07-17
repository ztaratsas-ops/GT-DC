# Fall Line — build brief

This is the spec. Read it fully before writing code. `seed.json` holds all real data (73 DC activities with coordinates and hand-written notes, 5 cities, a weekly rhythm, a starter recipe library, a career tracker, dated events, a setup checklist). Use it as the single source of truth. Do not invent activities or rewrite the notes — they are specific and hand-written.

## One-user personal life app

Built for one person, Zoe. It runs her life in a city: what to do, who to see, what to eat, where she works, and her job hunt. She is in Washington DC for a fall semester (Aug 23 – Dec 4, 2026), living at Stanton Park in Capitol Hill, working a 9–5 internship Mon–Fri, with class Tue & Wed 6–9pm. She may later live in DC, greater DC, Charleston, Atlanta, or greater Atlanta — so the app is multi-city from day one, but only DC is built out now.

She has never built or used anything like this, and she is worried about isolating herself in a new cold city. The app's deepest job is to reduce the friction between a free evening and actually leaving the apartment.

## Build in phases. Do not attempt everything at once.

Ship each phase working and deployed before starting the next. Each phase is independently useful.

- **Phase 1 — Do Something.** The "what do I do right now" engine + activity list + map. Highest value, no integrations.
- **Phase 2 — My Week.** Weekly schedule with the rhythm, custom plans, me-time / relax / grocery / fun blocks. Local only.
- **Phase 3 — Food.** Meal planning, recipe library, auto grocery lists.
- **Phase 4 — People & Jobs.** Career tracker: full-time opportunities, contacts, coffee chats, follow-up nudges.
- **Phase 5 — Google Calendar sync.** Two-way with her real calendar. Hardest; do last, on its own.
- **Phase 6 — Multi-city + Settings.** City switcher, editable home/work addresses.

Stop after each phase and let her see it.

## Tech direction

React + Vite + TypeScript, Tailwind, react-router (tabs), react-leaflet (map). Ship as an installable PWA (manifest + service worker) so it lives on her Android home screen and works offline after first load. No Play Store, no native build.

- **Persistence:** start with `localStorage` behind a small typed wrapper so it can be swapped for a hosted store later. Do not build a backend until Phase 5 forces it.
- **Data:** load `seed.json`; type every shape. Content edits must never require touching components.
- **Deploy:** static host (Netlify/Vercel/GitHub Pages free tier). Document a one-command redeploy in the README.
- **Google Calendar (Phase 5):** Google OAuth + Calendar API. Needs real credentials and a token flow; the one piece that may need a tiny serverless function. Keep it isolated so the rest of the app never depends on it being connected.

---

## Phase 1 — Do Something

**Now (flagship).** Four one-tap inputs: who's with you (**solo / 2–3 people / group / date**), how much time (**~1hr / half-day / all-day / day-trip / weekend-trip**), how cold (**warm / chilly / cold**), budget (**anything / free**). Output: three matching activities as a departures board (see design). Shuffle re-rolls. Tap one → detail sheet: cost, how to get there from home, hours to budget, the hand-written note, "Open in Maps" deep link, website, "add to list."

- Auto-detect temperature (Open-Meteo, no key): `https://api.open-meteo.com/v1/forecast?latitude=38.8899&longitude=-76.9967&current=temperature_2m&temperature_unit=fahrenheit`. Bands: ≥68 warm, 48–67 chilly, <48 cold. Always overridable.
- Filter: match `company`, `hours <= selected + buffer`, `tempBands` includes band, budget, `months` includes current month (skip month filter outside Aug–Dec so it's testable).
- The `company` field uses solo/date/group; map "2–3 people" to a subset of group or extend the data. Empty state names the filter excluding the most and offers to loosen it.
- Trip options (day-trip / weekend-trip) filter to day-trip-tagged activities and surface Charleston/Atlanta/NYC/Shenandoah patterns.

**List.** All activities as a bucket list, grouped by category, checkable, progress bar, filters (all / free / not-yet / done). Persists.

**Map.** Pin neighborhoods, not venues. Size by count. Home neighborhood visually distinct. Tap → what's there. "Open in Maps" uses a Google Maps search URL, not stored coordinates, for live directions from wherever she is. Dark tiles.

## Phase 2 — My Week

Calendar Aug 23 – Dec 4, plus a weekly planner.

- **Rhythm** (`seed.json > weeklyRhythm`): tap a day → its shape. Render `fixed` (work, class) in alert red, `anchor` (isolation-insurance, me-time, grocery, meal-prep, Thursday social block, Saturday explore block) in signature amber, `habit` quiet. Anchors read as the day's most important thing.
- **Custom plans:** add/remove dated plans that persist; mark days that have them.
- **Dated events** (`seed.json > datedEvents`): distinct marker; several flagged VERIFY — surface the flag. Highlight Nov 1 (clocks change, dark ~4:55pm — hardest adjustment).
- **Balance:** ensure each week has me-time, relax, grocery, and fun; flag a week missing one.

## Phase 3 — Food

Driven by `seed.json > recipeLibrary`.

- **Preferences:** cuisines, meals per week (breakfast/lunch/dinner/snacks), max weeknight prep time, batch day. Editable; seed has starters.
- **Weekly meal plan:** pick recipes around her constraints — Tue & Wed dinners must be grab-and-go, eaten by 5:45 before class (tags `class-night`, `cold-ok`). Respect max prep time and servings vs meals-needed.
- **Grocery list:** auto-generate from the week's recipes, combine duplicates, group by aisle (seed ingredients carry `aisle`). Checkable in-store. Subtract pantry staples she marks as owned.
- **Snacks** as their own line. Let her add one-off items.

## Phase 4 — People & Jobs

`seed.json > careerTracker`. Lightweight CRM for a post-grad defense/national-security/gov-affairs hunt.

- **Job opportunities:** org, role, type, link, deadline, status (researching→applied→interviewing→offer/rejected), location (any of her cities), notes. Sort by deadline; flag deadlines within 7 days.
- **Contacts:** name, org, role, how she knows them, status (to-reach→reached-out→scheduled→met→following-up), last contact, next step, notes.
- **Coffee chats:** who, date, location (pull from her activity venues — a coffee chat is also a thing to do), prep notes, follow-up-sent flag. Nudge if follow-up not sent 2 days after a logged chat.

## Phase 5 — Google Calendar sync

Two-way. Rhythm blocks, custom plans, meal-prep, coffee chats push to her real calendar; real events show in-app so nothing double-books. Isolated module; app fully works without it. Google OAuth + Calendar API; a minimal serverless function acceptable here and only here.

## Phase 6 — Multi-city + Settings

- **City switcher:** DC / Greater DC / Charleston / Atlanta / Greater Atlanta (`seed.json > cities`). Switching filters activities, map, home/work. Only DC has activities now; others are empty scaffolds to fill later.
- **Settings:** edit home/work per city (drives commute + Metro-pass-vs-pay math), cuisine prefs, meals-per-week, window dates.

---

## Design — "Departures board"

Metaphor: a transit departures board. The app is about *going somewhere*, and the six DC Metro line colors (Red, Orange, Blue, Green, Yellow, Silver) are this city's signature. Spend the boldness here; keep the rest disciplined.

- **Palette:** concrete-black bg `#17171A`, chalk text `#E8E6E1`, amber "LED" signature `#F5A623` (board + anchors), alert red `#BF2033` (fixed/immovable), the six Metro colors only as functional line indicators.
- **Type:** condensed display (Barlow Condensed) for board/headers; Inter for body; IBM Plex Mono for times, costs, metadata.
- **Signature element:** each Now result is a "departure" — colored line-bullet (which train), destination in condensed amber caps, neighborhood + cost in mono, hours in the right rail like a track number.
- **Quality floor:** phone-first responsive, visible keyboard focus, `prefers-reduced-motion` respected, real empty/error states in the interface's own voice.

A working single-file HTML prototype of Phase 1 already exists; rebuild it properly (typed components, PWA, deployable), keep the departures-board identity, then extend into later phases.

## Personalization that must survive

- **Isolation is the enemy.** Thursday-evening and Saturday-explore anchors are load-bearing. Skipping one should feel like a decision, not a drift.
- **Cold arc drives timing.** Sept outdoor-everything; Oct front-load ambitious trips; Nov pivot indoors and protect anchors when it's dark at 5; Dec free holiday magic. Encoded per activity in `months` + `tempBands`.
- **Long-distance boyfriend** visits some weekends (she visits him in Charleston others). Date-tagged activities exist; a weekend solo↔date mode is a strong option.
- **Transport reality:** scooter until dark and freezing; after Nov 1 nudge Metro/bus for night trips.

## Guardrails

- No account systems, social features, or users beyond her.
- Don't replace hand-written notes with generic copy.
- Seed is the source of truth; content edits shouldn't touch components.
- Present anything marked VERIFY (2026 festival dates) as unconfirmed.
- Don't start Phase 5's backend until Phases 1–4 ship and work locally.
