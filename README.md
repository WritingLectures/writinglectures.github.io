# The Comfort of the Cage

A static, local-first prototype of an interactive philosophical experience. The feed includes attributed Pexels photographs. Other illustrations and narrative copy are temporary AI-assisted scaffolding for replacement by the project authors. No academic compliance claim is made.

## Run and deploy

Open `index.html` in a modern browser, or run a local static server from this directory, for example `python -m http.server 8000`, then visit `http://localhost:8000`. Deploy the contents of this folder to any static web host. There is no build step, backend, account or analytics. Feed images are stored locally; individual photo-credit links open Pexels when selected. Session data is held in sessionStorage, if available, and can be cleared with Reset this session.

## Architecture and interaction map

`index.html` is the entry point, `style.css` contains the responsive design, `content.js` holds editable fictional content, `photo-content.js` holds photo metadata and feed descriptions, `furnishings.js` defines the furnishing catalog and SVG layers, and `app.js` owns state, rendering and interactions. The versioned state is stored per browser tab. Foreground time pauses when the document is hidden; it is not a measure of attention.

Landing → Home → Digital / Golden / Mirror / Familiar / Social / Button / Collection. The persistent open door leads to Reflection → Outside → Go Live → Home. Browser controls remain available. Activities can be left unfinished. The Familiar room has its own open door from the start.

## Semiotic design inventory

- Open door: available departure, repeated across the experience.
- Points and collection: visible indicators that imply value without establishing an obligation.
- Life metrics: selected measures foreground security and standing while another dimension is revealed later.
- Mirror trends: a changing convention rather than a judgment of appearance.
- Hearts: fictional approval translated into a visible number.
- Go Live: an apparent ending that returns to the interface.

## Asset and authorship manifest

| ID | Path | Purpose | Source / author | License | Placeholder | AI assistance | Replacement |
|---|---|---|---|---|---|---|---|
| cage-scene | `app.js` (cage SVG), `furnishings.js` | Cage, bird and 52 furnishing layers | Codex | Project authors should determine rights | Yes | Yes | Required |
| avatar | `app.js` / platform emoji | Fictional styling | Codex / device font | Platform-dependent | Yes | Yes | Required |
| landscape | `style.css` | Outside composition | Codex CSS | Project authors should determine rights | Yes | Yes | Required |
| narrative | `content.js` and `app.js` | Activity and interface text | Codex | Project authors should determine rights | Yes | Yes | Required |
| feed photos | `assets/pexels-*.jpg` | Digital Cage | Pexels photographers; see `PHOTO_CREDITS.md` | Pexels License | Yes | Source does not disclose creator workflow | Replaceable |
| sound | none | Optional ambience | None | N/A | N/A | No | Optional |

Codex implemented technical scaffolding, temporary SVG/CSS artwork, interaction logic and demonstration copy. No original assets were supplied. Third-party Pexels photographs and their individual credits are recorded in `PHOTO_CREDITS.md`. Project authors should create and review their own art and writing, record sources and licenses, and independently determine course-policy compliance. No essay is included.

## Replacement guide

Replace the `cage()` SVG in `app.js` with layered original artwork while retaining the accessible name and visible open door. The replaceable SVG fragments, preview view boxes, furnishing IDs and prices are maintained in `furnishings.js`. Replace portrait, landscape and decorative visuals in the relevant view functions and stylesheet. Edit `photo-content.js` for feed photographs and descriptions and the arrays in `content.js` for fictional life, social scenarios and furnishings; preserve their current data shapes. Review all inline interface text in `app.js` for human authorship.

## Known limitations and departures

This is a compact functional prototype, not the complete polished artwork described in the master specification. The central activity entrances use an accessible object list and overlay controls on the illustration. The Golden Cage uses a four-day time allocation game and a calculated retrospective, rather than the full branching life simulator. Each day starts empty and permits up to ten allocated hours. The Familiar Cage has a time-entry clock, books that can be placed in order, and a letter, but is not yet a richly illustrated point-and-click room. The Social activity uses 28 authored choice-based scenarios and repeats the bank after the last one; the other activities need more tactile interaction. The bird responds to a button and a decorative pointer light is available on mouse devices. The Mirror Cage uses the same SVG plate across three fictional presentations. Each fictional choice feeds one fictional family and has its own price and simulated likes; the budget and tally can be reset. No donations, social posts or real transactions occur. A Small Diversion starts at 1 and adds the next integer to its display on each press; it awards the same increment as Comfort Points. The feed contains 18 Pexels photographs in a randomized, session-stable order and can be revisited; simulated time, achievements, detailed per-action analytics, rich feed interactions, elaborate avatar controls, optional sound, and additional furniture beyond the 52-piece collection are not implemented. The outside landscape is CSS artwork. Session reflection reports a subset of tracked values. Stored state is session-scoped and may be lost when the tab closes. A corrupted or unavailable storage falls back to a fresh in-memory state. Decorative motion respects reduced-motion settings and has an in-app switch.

Human refinement should focus on original artwork and writing, richer conditional consequences, activity-specific interaction design, accessibility review with assistive technologies, and visual testing across devices before submission.




## Comfort Point balance

The Digital, Golden, Mirror, Social and Familiar cages each have their own session-scoped Comfort Point sequence: 15, 30, 45, 75, 120 and so on, with each term the sum of the preceding two. A qualifying interaction advances that cage’s sequence independently. Small Diversion keeps its original 1, 2, 3, 4 and onward Comfort Point increments. The Digital Cage can be revisited without clearing likes or saves. The Golden Cage awards points when a day with at least one allocated hour passes; fictional Mirror orders, Social responses and Familiar discoveries also qualify. The diversion’s displayed number starts at 1 and grows by its Comfort Point increment. Existing points and furnishings are retained. Rewards and balances are bounded at JavaScript’s maximum safe integer.

The collection contains 52 unique items. Prices run from 25 to 500,000 points; buying the complete collection costs 5,120,470 points. These are illustrative game values, not claims that activities take equal time.
