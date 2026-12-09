---
name: StockLoop Order Desk
description: The distributor's order desk. A live reorder call building a docket against live stock, set in route lines and signage type. Four inks, one motion moment.
source: Recorded from the shipped build (app/page.tsx, app/globals.css, app/layout.tsx, components/live-call.tsx, components/stop-glyph.tsx). Seed 44fc9b35. The earlier beat-map hero and components/drive-when-seen.tsx were removed; they did not land the product idea.
scope: Landing page (/). The /console route is outside this system (see Known drift).
colors:
  paper: "#edf0ea"        # the desk; page ground, sticky header
  sheet: "#f7f8f4"        # the slip; alternating sections, the live-call docket, the rep docket, stop fills, text on night
  ink: "#0f1720"          # print; type, stop rings, depot, night ground
  ink-soft: "#3d4852"     # secondary print; body copy, store-side speech, meta
  route: "#2341c9"        # the loop; agent voice, done dots, change tags, headline accent, hover, focus
  route-tint: "#c9d2f1"   # tinted road in legend symbols
  route-night: "#9aabff"  # route on ink ground
  signal: "#c4321c"       # exceptions only: sent-to-rep, stockout
  signal-night: "#ff8f78" # signal on ink ground (reserved; no current use)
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
  glyph: full       # stops are circles; the terminus station is a square
spacing:
  container: "max-w-7xl, px-5 / sm:px-8"
  section: "py-24 / lg:py-32, border-t ink/12"
  head-to-body: "mt-12 to mt-16"
  row: "py-8 legend rows, py-6 ledger rows, py-2.5 order rows, gap-3 transcript lines"
  column-gap: "gap-12/14, lg:gap-16/20"
elevation:
  flat: "default; structure comes from hairlines, not shadow"
  sheet-shadow: "0 1px 0 rgba(15,23,32,.06), 0 18px 40px -18px rgba(15,23,32,.28); dockets only (live call, rep hand-off)"
motion:
  live-call: "11.2s run on a step clock (components/live-call.tsx STEPS); starts at 45% in view; reduced motion shows the finished call"
  line-in: "0.5s cubic-bezier(0.16, 1, 0.3, 1), 10px rise from 0 opacity; each new transcript line"
  row-in: "1.1s same curve, opacity in with a route/10 tint that fades out; each new order line"
  voice: "0.85s / 0.65s ease-in-out infinite scaleY 0.28 -> 1; only while someone is speaking"
  dot-blink: "1s infinite, three dots staggered 0.15s; 'checking stock' only"
  hover: "transition-colors 200ms"
---

# StockLoop: the order desk

## Overview

The page shows the product doing its job. The hero is a live reorder call: a store owner and the agent talk (translated), and underneath, the order builds line by line, each line checked against live stock as it is spoken. A stockout gets swapped, an offer gets declined, stock counts drop as the order is placed, and the swap is flagged for a rep. Everything else borrows the order desk's furniture: docket slips, ruled ledgers, legend rows, route lines and stop markers.

The world is operational, not decorative. Type is highway signage (Barlow Condensed) over a sturdy grotesque (Barlow). Colour is four inks and nothing else. There is exactly one authored motion moment: the live call.

## Colors

Strategy: **strict four-ink set.** Paper, ink, route cobalt, signal red. Tints and night variants are the same inks, not new hues.

- **Paper / sheet.** Two paper tones carry the whole surface. `paper` is the desk (page ground, header); `sheet` is the slip (alternating sections, dockets, the inside of every stop marker). Sections alternate paper and sheet; there is no third ground on light.
- **Ink.** All type and all structure. Hairlines are ink at low alpha: `/10` between rows, `/12` for section and list borders, `/15` for table and ledger heads, `/25` for the docket tear rule. Heavy rules are solid ink at 2px (record header) or 3px (the lead audience row).
- **Route.** Everything that means "the agent is handling it": the agent's speaker label and voice wave, the call timer while on a call, done stop dots, the headline's second sentence, "On the loop" column head, the "swapped in" change mark, the row-in flash, "offered", link and button hover, focus ring, caret, selection, scrollbar hover. `route-tint` is the tinted road in legend symbols.
- **Night.** One ink ground for the closing band and footer (`.on-night`). On it, text is `sheet` (at `/80` for copy, `/70-75` for small), and route becomes `route-night`. Focus and selection switch to night values under `.on-night`.

### Named rule: Signal is for exceptions

`signal` appears only where the loop breaks and a person must act: a stop sent to a rep (ring and dot), "out of stock" in the live call before it is swapped, the stockout legend symbol, the rep docket's 2px header rule and its "next step" label. It is never decoration, never a hover, never an accent for emphasis. If nothing is wrong, nothing is red.

### Named rule: No fifth ink

No gradients, no new hues, no greys outside ink-at-alpha. A need for a new colour is answered with an existing ink at a different weight, alpha or line style (see the trade lines: solid, double, dashed, ink).

## Typography

Two families from one lineage, both loaded through `next/font` in `app/layout.tsx`.

- **Barlow Condensed (`font-sign`)** is signage: every heading, store name, list title, column head, speaker name, call status, button label and the wordmark. Weights 600 for headings and labels, 700 for the wordmark and docket titles.
- **Barlow (`font-text`)** is the running text: ledes, body, notes, meta. 400 for copy, 500 for nav, meta and emphasised list items, 600 only for the signal note.

Ramp shape: **steep and tight at the top, calm below.** Display and section heads run at 0.92-0.96 leading with slight negative tracking and `text-wrap: balance`; body copy opens out to 1.6-1.65 with `text-wrap: pretty` and a measure capped near 33-40rem. Item titles sit at roughly 1.5-1.75rem in the sign face; there is a clear jump from item title to body.

Numerals in records and meta are `tabular` (tabular, lining). The headline's split ("Don't digitize the store." in ink, "Digitize the call." in route) is the pattern for display accents: one sentence, one ink change, no other ornament.

## Layout

- One container: `max-w-7xl`, `px-5 sm:px-8`. Sections are `py-24 lg:py-32` with an ink/12 top hairline.
- Asymmetric two-column grids in fractional pairs (`5fr/7fr`, `7fr/5fr`, `4fr/8fr`, hero `0.86fr/1.14fr`), collapsing to one column below `lg`.
- Lists are ruled, not carded: `divide-y` rows between top and bottom hairlines. Cards with borders and radii are not part of this world; the only lifted object is the docket.
- The hero is the headline beside the live-call docket. The hero grid is `grid-cols-[minmax(0,1fr)]` below `lg` so the docket's table can never widen the page. Below `sm` the call status shortens ("Ended 1:52") and the stock cell drops its struck before-value.

## Elevation and depth

Flat by default. Depth comes from paper on paper (sheet over paper) and from hairlines. The single shadow, `sheet-shadow`, is soft, offset downward and ink-tinted: a paper slip lifted off the table. It belongs only to dockets.

## Components

### Live call (`LiveCall`, components/live-call.tsx)
The hero. One docket (sheet, `sheet-shadow`, no radius) in three bands:
1. **Call bar** over a 2px ink rule: store name (sign 700), area · language · cycle (ink-soft, truncates), and on the right the five-bar **voice wave** (route while the agent speaks, ink while the store speaks, still and faint otherwise) beside the status: "Dialling…" (ink), "On call · m:ss" (route), "Call ended · 1:52" (ink-soft). Tabular numerals.
2. **Transcript window**: fixed `12rem`, a flex column anchored to the bottom so the newest line is always last; older lines are clipped under a top mask fade, and anything older than the last two sits at 45% opacity. Rows are a 3.6rem speaker column (sign face; Agent in route with ink copy, Store in ink with ink-soft copy).
3. **Order**: a table whose area height is reserved for all four lines, so the card never grows mid-call. Lines land with `row-in`; the stock column reads "checking stock" with blinking dots, then the result: "out of stock" in signal, "40 in stock" with a done StopGlyph, later "28 left" with the struck before-value. Superseded lines strike through in ink-soft; the replacement carries the "swapped in" change mark; an offer reads "offered" (route) then "offer declined" (ink-soft).
4. After the call: a full-bleed 2px dashed tear rule, a done StopGlyph with "Order placed, stock reserved. Swap flagged for your rep." and a "Replay the call" text button (route, underlined). This strip is always laid out and fades in, so nothing shifts.
5. A footnote labels the scenario as synthetic and translated, matching the demo console.

### Stop marker and StopGlyph
The system's one state carrier. A circle with a `sheet` fill and a 3px ring, plus a centre dot:

| state | ring | dot | extra |
|---|---|---|---|
| done (ordered) | ink | route | |
| rep (sent to a rep) | signal | signal | note in signal 600 |
| live (on a call now) | ink | route | open route ring around it |
| next (due) | ink at 0.62 | none | |

`StopGlyph` (components/stop-glyph.tsx) is the marker at 24px and it is **the list bullet and state mark of the whole page**: the live call's stock checks and order-placed line, the control list and the rep docket header all use it. No other bullet, check or icon glyph is used for lists.

### Legend rows
Leak symbols (56 x 40 SVG) sit in a narrow left column beside a sign-face title and body description, ruled top and bottom: a map key applied to prose. Symbols are drawn from the route vocabulary (tinted road, dashed quiet stop, short driven stub, signal stockout).

### Station line
The four-step "how" sequence is a route: stations as 28px ink-ringed circles joined by a 7px route bar, vertical on mobile and horizontal from `md`. The terminus station is a filled ink square.

### Trade lines
Each trade gets a line style drawn from the route vocabulary: solid route, double route, dashed route, solid ink, with its stop types listed beneath in ink-soft 500.

### Docket record
The slip a call produces: the live call in the hero, and the rep hand-off in the control section (paper on a sheet section). `sheet-shadow`, no radius:
1. meta line: number and timestamp, 0.82rem ink-soft tabular, justified apart;
2. title row in the sign face over a 2px rule: ink for a normal record, **signal** for a hand-off;
3. key/value `dl` (ink-soft term, ink value) and/or a tabular comparison table with ink/15 head rule and ink/10 row dividers;
4. StopGlyph checklist;
5. a full-bleed **2px dashed ink/25 tear rule** and a centred 0.8rem footnote.

Superseded lines are struck through (`line-through`, ink/40) in ink-soft; replacements carry a **change mark**: a route-filled tag, 3px radius, sign face 0.8rem 600, sheet text.

### Buttons
`min-h-12`, `rounded-md`, `px-5`, sign face 1.12rem 600. Primary: ink fill, sheet text, hover to route. Secondary: 1.5px ink/80 border, hover border and text to route. Night variants: sheet fill hovering to route-night; sheet/55 border hovering to route-night. The closing band scales them to `min-h-14`, 1.25rem. A trailing stroke arrow marks the forward action only.

### Closing route
The CTA band ends the loop off the sheet: a 9px route-night line running into an ink stop ringed in sheet, labelled "Your first store". The visitor is the next stop.

### Wordmark
`LoopMark`: an octilinear route-cobalt loop, an ink depot square, a sheet stop ringed in ink, beside "StockLoop" in the sign face 700. The night version swaps to route-night and sheet.

## Motion

One authored moment: **the live call.** When the hero docket is 45% in view, a step clock plays an 11.2s call: dialling, connect, then each spoken line arrives (`line-in`) while the voice wave moves for whoever is speaking, and the order lines it causes land (`row-in`) with a "checking stock" beat before the stock result. The call ends on a finished order with stock reduced and a replay control. The voice wave and the blinking dots are parts of this one moment, not separate effects; they only run while the call is live.

- The card keeps a fixed height through the whole run (fixed transcript window, reserved order area, always-laid-out footer), so the hero never reflows.
- `prefers-reduced-motion: reduce` jumps straight to the finished call; `line-in`, `row-in`, the wave and the dots are disabled.
- All other motion is colour transitions at 200ms. No scroll reveals, no parallax, no hover lifts.

## Browser surfaces

Selection is route at 20% (route-night at 32% on night). Focus is a 2px route outline at 3px offset, 4px radius (route-night on night). Caret is route. Scrollbar is thin, ink at ~0.3 on a paper-bordered thumb, route on hover. Links underline at 0.22em offset, 1.5px thick.

## Do and don't

- Do show the product working (calls, orders, stock) rather than decorating around it. Draw any illustration from the route vocabulary: octilinear lines, stops, legend symbols. Do label any sample or demo data as synthetic, on the artifact itself.
- Do use StopGlyph for every list marker and state mark.
- Do keep emphasis to a single ink change (route on a display line, signal only on an exception).
- Don't add a fifth ink, a gradient, or a coloured section ground other than paper, sheet and the single ink night band.
- Don't use signal for anything that is not a break in the loop.
- Don't put cards, radii or shadows on lists; rule them. Shadow is for docket slips.
- Don't add a second motion moment. The live call is the page's only animation.

## Known drift (not part of this system)

- **/console** still runs on its own older warm palette (literal hex classes) and Sofia Sans. `globals.css` keeps `--background/--foreground/--surface/--accent` aliases and `--font-sans` (Sofia Sans) only so that surface keeps rendering; `body` still defaults to Sofia Sans, which the landing page overrides with `font-text`. Bringing /console onto the four inks and the Barlow pair is outstanding work, not a precedent.
- The landing header nav is hidden below `lg` with no menu replacement; only the "Try the demo" button remains. Recorded as a gap, not as a rule.
- `signal-night` is defined but unused; it is the sanctioned value if an exception ever has to appear on the night band.
