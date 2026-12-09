---
name: StockLoop Beat Map
description: A distributor's beat plan, drawn as a transit-style loop route on cool map paper. Four inks, signage type, one motion moment.
source: Recorded from the shipped build (app/page.tsx, app/globals.css, app/layout.tsx, components/drive-when-seen.tsx). Direction "beat map", seed 44fc9b35, direction 6.
scope: Landing page (/). The /console route is outside this system (see Known drift).
colors:
  paper: "#edf0ea"        # the map table; page ground, sticky header
  sheet: "#f7f8f4"        # the map sheet; alternating sections, docket records, stop fills, text on night
  ink: "#0f1720"          # print; type, stop rings, depot, night ground
  ink-soft: "#3d4852"     # secondary print; body copy, grid refs, meta
  route: "#2341c9"        # the loop; driven route, live/done dots, headline accent, hover, focus
  route-tint: "#c9d2f1"   # the planned (undriven) loop and side roads
  route-night: "#9aabff"  # route on ink ground
  signal: "#c4321c"       # exceptions only: sent-to-rep, stockout
  signal-night: "#ff8f78" # signal on ink ground (reserved; no current use)
  contour: "rgba(15, 23, 32, 0.075)"
typography:
  sign: "Barlow Condensed (next/font, 500/600/700), var(--font-barlow-condensed), utility font-sign"
  text: "Barlow (next/font, 400/500/600), var(--font-barlow), utility font-text"
  display: { family: sign, size: "clamp(3.2rem, 7vw, 5.6rem)", weight: 600, leading: 0.92, tracking: "-0.015em" }
  display-close: { family: sign, size: "clamp(2.8rem, 6vw, 5.2rem)", weight: 600, leading: 0.92, tracking: "-0.015em" }
  section: { family: sign, size: "clamp(2.4rem, 4.6vw, 4rem)", weight: 600, leading: 0.96, tracking: "-0.01em" }
  subsection: { family: sign, size: "clamp(1.9rem, 3.2vw, 2.6rem)", weight: 600, leading: 1.25 }
  item: { family: sign, size: "1.5rem-1.75rem", weight: 600, leading: 1.25 }
  label: { family: sign, size: "1.02rem-1.15rem", weight: 600 }
  button: { family: sign, size: "1.12rem", weight: 600, tracking: "0.01em" }
  lead: { family: text, size: "1.15rem-1.2rem", weight: 400, leading: "1.6-1.65" }
  body: { family: text, size: "1.02rem-1.08rem", weight: 400, leading: 1.65 }
  small: { family: text, size: "0.875rem-0.98rem", weight: "400/500" }
  meta: { family: text, size: "0.8rem-0.82rem", weight: 500, numerals: "tabular lining" }
rounded:
  tag: 3px
  focus: 4px
  control: 6px      # rounded-md buttons
  glyph: full       # stops are circles; the depot and terminus station are squares
spacing:
  container: "max-w-7xl, px-5 / sm:px-8"
  section: "py-24 / lg:py-32, border-t ink/12"
  head-to-body: "mt-12 to mt-16"
  row: "py-8 legend rows, py-6 ledger rows, py-4 transcript rows, py-2.5 beat sheet"
  column-gap: "gap-12/14, lg:gap-16/20"
elevation:
  flat: "default; structure comes from hairlines, not shadow"
  sheet-shadow: "0 1px 0 rgba(15,23,32,.06), 0 18px 40px -18px rgba(15,23,32,.28); docket records only"
motion:
  route-drive: "3.8s from 0.4s delay; eased travel cubic-bezier(0.45, 0, 0.2, 1) between stops, 0.3s dwell on each call; pathLength-normalized dash"
  call-head: "same keyframes as route-drive via offset-path on the driven path; fades in at 3%, out at 97-100%"
  arrive-ripple: "0.9s cubic-bezier(0.16, 1, 0.3, 1), scale 1 -> 2.7, 0.8 -> 0 opacity, at each stop's --at"
  stop-light: "0.5s cubic-bezier(0.16, 1, 0.3, 1), scale 0.25 -> 1, no overshoot, --at + 0.12s"
  stop-note: "0.6s same curve, 0.3 -> 1 opacity and 4px rise, --at + 0.15s"
  live-ripple: "2.8s infinite, two rings 1.4s apart, live stop only"
  hover: "transition-colors 200ms"
---

# StockLoop: the beat map

## Overview

The page is a salesman's beat plan. A loop route runs from the depot through every store on the beat; each store is a stop, its state is printed on the marker, and the weekly reorder call is the loop itself. Everything else on the page borrows the map's furniture: legend rows, a key, grid references, neatline, contour terrain, docket slips for the records a call produces.

The world is cartographic and operational, not decorative. Type is highway signage (Barlow Condensed) over a sturdy grotesque (Barlow). Colour is four inks and nothing else. There is exactly one authored motion moment: a call travels the beat.

## Colors

Strategy: **strict four-ink set.** Paper, ink, route cobalt, signal red. Tints and night variants are the same inks, not new hues.

- **Paper / sheet.** Two paper tones carry the whole surface. `paper` is the table the map lies on (page ground, header); `sheet` is the map sheet itself (alternating sections, docket records, the inside of every stop marker). Sections alternate paper and sheet; there is no third ground on light.
- **Ink.** All type and all structure. Hairlines are ink at low alpha: `/10` between rows, `/12` for section and list borders, `/15` for table and ledger heads, `/25` for the docket tear rule. Heavy rules are solid ink at 2px (record header) or 3px (the lead audience row). Map grid lines run at `0.06`, contours at `0.12` with the outer ring at `0.17`, the neatline at `0.32`.
- **Route.** The loop and everything that means "running on the loop": the driven line, done/live stop dots, the headline's second sentence, "On the loop" column head, the Agent speaker in transcripts, the "swapped in" change mark, link and button hover, focus ring, caret, selection, scrollbar hover. `route-tint` is the planned loop and side roads, drawn beneath so nothing starts empty.
- **Night.** One ink ground for the closing band and footer (`.on-night`). On it, text is `sheet` (at `/80` for copy, `/70-75` for small), and route becomes `route-night`. Focus and selection switch to night values under `.on-night`.

### Named rule: Signal is for exceptions

`signal` appears only where the loop breaks and a person must act: a stop sent to a rep (ring and dot), the rep's note on the map, the stockout legend symbol, the rep docket's 2px header rule and its "next step" label. It is never decoration, never a hover, never an accent for emphasis. If nothing is wrong, nothing is red.

### Named rule: No fifth ink

No gradients, no new hues, no greys outside ink-at-alpha. A need for a new colour is answered with an existing ink at a different weight, alpha or line style (see the trade lines: solid, double, dashed, ink).

## Typography

Two families from one lineage, both loaded through `next/font` in `app/layout.tsx`.

- **Barlow Condensed (`font-sign`)** is signage: every heading, stop name, map label, list title, column head, speaker name, button label and the wordmark. Weights 600 for headings and labels, 700 for the wordmark, record titles, cartouche and depot.
- **Barlow (`font-text`)** is the running text: ledes, body, notes, meta. 400 for copy, 500 for nav, meta and emphasised list items, 600 only for the signal note.

Ramp shape: **steep and tight at the top, calm below.** Display and section heads run at 0.92-0.96 leading with slight negative tracking and `text-wrap: balance`; body copy opens out to 1.6-1.65 with `text-wrap: pretty` and a measure capped near 33-40rem. Item titles sit at roughly 1.5-1.75rem in the sign face; there is a clear jump from item title to body.

Numerals in records and meta are `tabular` (tabular, lining). The headline's split ("Don't digitize the store." in ink, "Digitize the call." in route) is the pattern for display accents: one sentence, one ink change, no other ornament.

## Layout

- One container: `max-w-7xl`, `px-5 sm:px-8`. Sections are `py-24 lg:py-32` with an ink/12 top hairline.
- Asymmetric two-column grids in fractional pairs (`5fr/7fr`, `7fr/5fr`, `4fr/8fr`, hero `0.86fr/1.14fr`), collapsing to one column below `lg`.
- Lists are ruled, not carded: `divide-y` rows between top and bottom hairlines. Cards with borders and radii are not part of this world; the only lifted object is the docket.
- The hero is the headline beside the beat map. Below `sm` the map keeps its shape but drops its labels, cartouche, key and margin furniture; a figcaption plus a keyed **beat sheet** (`ol` of StopGlyph, name, grid ref, note) carries the information instead. Map grid refs scale up below `sm` to stay legible.

## Elevation and depth

Flat by default. Depth comes from paper on paper (sheet over paper) and from hairlines. The single shadow, `sheet-shadow`, is soft, offset downward and ink-tinted: a paper slip lifted off the table. It belongs only to docket records.

## Components

### Beat map (`BeatMap`)
SVG sheet `780 x 606`: grid references A-E / 1-4 in the margin (sign face, ink-soft), faint grid, contour terrain, a route-tint side road, ink neatline at 0.32, cartouche top-left ("Monday beat", sample-data line), margin furniture along the foot ("Schematic, not to scale" / "Sample edition · synthetic data"), and a key box bottom-right. The loop is **octilinear**: only horizontal, vertical and 45-degree segments, round joins. It is drawn in three layers: a 19px `sheet` casing that lifts it off the terrain, the 11px `route-tint` planned loop, and the 11px `route` driven segment. The depot is an ink square with a sheet core.

### Stop marker and StopGlyph
The system's one state carrier. A circle with a `sheet` fill and a 3px ring, plus a centre dot:

| state | ring | dot | extra |
|---|---|---|---|
| done (ordered) | ink | route | |
| rep (sent to a rep) | signal | signal | note in signal 600 |
| live (on a call now) | ink | route | open route ring around it |
| next (due) | ink at 0.62 | none | label at 0.62, no animation |

`StopGlyph` is the same marker at 24px and it is **the list bullet of the whole page**: the map key, the mobile beat sheet, the record checklist, the control list and the rep docket header all use it. No other bullet, check or icon glyph is used for lists.

### Grid references
Every stop carries a grid ref (`A3`, `B2`, `D3`...) and it is cited wherever the stop appears: on the map label, in the beat sheet, in the docket header ("Monday beat · B2"), in the rep docket's stop line. A ref is set in the sign face (map) or ink-soft 500 (lists).

### Legend rows
Leak symbols (56 x 40 SVG) sit in a narrow left column beside a sign-face title and body description, ruled top and bottom: the key of a map applied to prose. Symbols are drawn from the route vocabulary (tinted road, dashed quiet stop, short driven stub, signal stockout).

### Station line
The four-step "how" sequence is a route: stations as 28px ink-ringed circles joined by a 7px route bar, vertical on mobile and horizontal from `md`. The terminus station is a filled ink square, echoing the depot.

### Trade lines
Each trade gets a line style drawn from the route vocabulary: solid route, double route, dashed route, solid ink, with its stop types listed beneath in ink-soft 500.

### Docket record
The artifact a call produces. A sheet (or paper, when the section ground is sheet) slip with `sheet-shadow`, no radius:
1. meta line: number and timestamp, 0.82rem ink-soft tabular, justified apart;
2. title row in the sign face over a 2px rule: ink for a normal record, **signal** for a hand-off;
3. key/value `dl` (ink-soft term, ink value) and/or a tabular comparison table with ink/15 head rule and ink/10 row dividers;
4. StopGlyph checklist;
5. a full-bleed **2px dashed ink/25 tear rule** and a centred 0.8rem footnote.

Superseded lines are struck through (`line-through`, ink/40) in ink-soft; replacements carry a **change mark**: a route-filled tag, 3px radius, sign face 0.8rem 600, sheet text.

### Transcript
Ruled rows, a 4.5rem speaker column in the sign face. Agent speaks in route with ink copy; Store in ink with ink-soft copy.

### Buttons
`min-h-12`, `rounded-md`, `px-5`, sign face 1.12rem 600. Primary: ink fill, sheet text, hover to route. Secondary: 1.5px ink/80 border, hover border and text to route. Night variants: sheet fill hovering to route-night; sheet/55 border hovering to route-night. The closing band scales them to `min-h-14`, 1.25rem. A trailing stroke arrow marks the forward action only.

### Closing route
The CTA band ends the loop off the sheet: a 9px route-night line running into an ink stop ringed in sheet, labelled "Your first store". The visitor is the next stop.

### Wordmark
`LoopMark`: an octilinear route-cobalt loop, an ink depot square, a sheet stop ringed in ink, beside "StockLoop" in the sign face 700. The night version swaps to route-night and sheet.

## Motion

One authored moment: **a call travels the beat.** A cobalt call head rides the driven path (CSS `offset-path`) and the route fills behind it (`pathLength=1` dash offset, same keyframes). It eases between stores and dwells 0.3s on each one while the store is "on the phone": a connect ripple (cobalt, or signal red for a hand-off) expands from the marker, the stop dot settles in without overshoot, and the outcome note rises from 0.3 opacity. Store names stay fully visible throughout. The run ends on the store being called now, where the head fades out and two slow ripples keep pulsing: the only looping motion on the page, and it means "live". Arrivals are at 0.45 / 1.45 / 2.30 / 3.15 / 3.80s into the run; each stop's `at` in page.tsx must match. The planned loop is always visible beneath, so the map never starts empty.

- At `lg` and up the draw plays on load. Below `lg` the map is under the fold, so the animations are **paused by default** and `DriveWhenSeen` sets `data-run` when 40% of the map is in view. A `<noscript>` style lets the run play without JS.
- `prefers-reduced-motion: reduce` shows the final state: full route, all dots, full notes; the call head and all ripples are hidden.
- All other motion is colour transitions at 200ms. No scroll reveals, no parallax, no hover lifts.

## Browser surfaces

Selection is route at 20% (route-night at 32% on night). Focus is a 2px route outline at 3px offset, 4px radius (route-night on night). Caret is route. Scrollbar is thin, ink at ~0.3 on a paper-bordered thumb, route on hover. Links underline at 0.22em offset, 1.5px thick.

## Do and don't

- Do draw new illustrations from the map vocabulary: octilinear route, stops, depot, legend symbols, grid refs. Do label any sample or demo data as synthetic, on the artifact itself.
- Do use StopGlyph for every list marker, and cite a stop's grid ref wherever the stop is named.
- Do keep emphasis to a single ink change (route on a display line, signal only on an exception).
- Don't add a fifth ink, a gradient, or a coloured section ground other than paper, sheet and the single ink night band.
- Don't use signal for anything that is not a break in the loop.
- Don't put cards, radii or shadows on lists; rule them. Shadow is for docket slips.
- Don't add a second motion moment. The travelling call (and the live pulse it ends on) is the page's only animation.

## Known drift (not part of this system)

- **/console** still runs on its own older warm palette (literal hex classes) and Sofia Sans. `globals.css` keeps `--background/--foreground/--surface/--accent` aliases and `--font-sans` (Sofia Sans) only so that surface keeps rendering; `body` still defaults to Sofia Sans, which the landing page overrides with `font-text`. Bringing /console onto the four inks and the Barlow pair is outstanding work, not a precedent.
- The landing header nav is hidden below `lg` with no menu replacement; only the "Try the demo" button remains. Recorded as a gap, not as a rule.
- `signal-night` is defined but unused; it is the sanctioned value if an exception ever has to appear on the night band.
