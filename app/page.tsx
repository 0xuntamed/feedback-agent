// StockLoop landing page, drawn as a distributor's beat map.
// Every store is a stop, the depot holds live stock, and the loop is the
// weekly reorder call. All store, product and call data here is synthetic.

import { DriveWhenSeen } from "@/components/drive-when-seen";

const CONTACT = "mailto:hello@stockloop.ai";

const navLinks = [
  { href: "#gap", label: "The gap" },
  { href: "#how", label: "How it works" },
  { href: "#call", label: "A sample call" },
  { href: "#trades", label: "Trades" },
  { href: "#control", label: "Control" },
];

function cn(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/* ------------------------------------------------------------------ marks */

function LoopMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <path
        d="M7 25 V13 L13 7 H25 V19 L19 25 Z"
        fill="none"
        stroke="var(--route)"
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      <rect x="3" y="21" width="8" height="8" rx="1.5" fill="var(--ink)" />
      <circle cx="25" cy="13" r="3.2" fill="var(--sheet)" stroke="var(--ink)" strokeWidth="2.2" />
    </svg>
  );
}

function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={cn("h-4 w-4", className)}>
      <path
        d="M3 10 H16 M11 5 L16 10 L11 15"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const button = {
  base: "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 font-sign text-[1.12rem] font-semibold tracking-[0.01em] transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50",
  primary: "bg-ink text-sheet hover:bg-route",
  secondary: "border-[1.5px] border-ink/80 text-ink hover:border-route hover:text-route",
  nightPrimary: "bg-sheet text-ink hover:bg-route-night",
  nightSecondary: "border-[1.5px] border-sheet/55 text-sheet hover:border-route-night hover:text-route-night",
};

/* -------------------------------------------------------------- beat map */

type Pt = [number, number];

// Smooth, deterministic contour ring (closed Catmull-Rom through a wobbled ellipse).
function contour(cx: number, cy: number, r: number, stretch: number, seed: number) {
  const n = 36;
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const rr =
      r *
      (1 +
        0.11 * Math.sin(3 * t + seed) +
        0.055 * Math.sin(5 * t + seed * 1.7) +
        0.04 * Math.cos(2 * t + seed * 0.6));
    pts.push([cx + rr * Math.cos(t) * stretch, cy + rr * Math.sin(t)]);
  }
  const f = (p: Pt) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  let d = `M${f(pts[0])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1)} ${f(c2)} ${f(p2)}`;
  }
  return `${d}Z`;
}

const hills = [
  { cx: 380, cy: 352, stretch: 1.35, seed: 0.4, radii: [36, 70, 104, 138, 172] },
  { cx: 712, cy: 92, stretch: 1.2, seed: 2.1, radii: [28, 58, 88, 118] },
  { cx: 40, cy: 590, stretch: 1.1, seed: 4.2, radii: [50, 92, 134] },
];

type StopState = "done" | "rep" | "live" | "next";

type Stop = {
  name: string;
  note: string;
  state: StopState;
  x: number;
  y: number;
  at?: number;
  /** Grid reference on the sheet (column A–E, row 1–4), cited wherever the stop appears. */
  ref: string;
  label: { x: number; y: number; anchor: "start" | "middle" };
};

// `at` is when the travelling call reaches each stop. It must match the
// route-drive / call-head keyframes in globals.css (3.8s from a 0.4s delay,
// easing between stops and dwelling 0.3s on each call).
const stops: Stop[] = [
  { name: "Gupta General Store", ref: "A3", note: "Hindi · usual order, confirmed", state: "done", x: 150, y: 360, at: 0.85, label: { x: 174, y: 356, anchor: "start" } },
  { name: "Lakshmi Stores", ref: "B2", note: "Tamil · tea swapped to 1kg", state: "done", x: 290, y: 200, at: 1.85, label: { x: 290, y: 152, anchor: "middle" } },
  { name: "Noor Supermarket", ref: "D2", note: "Arabic · fewer biscuits", state: "done", x: 470, y: 200, at: 2.7, label: { x: 470, y: 152, anchor: "middle" } },
  { name: "City Mart", ref: "D3", note: "English · sent to a rep", state: "rep", x: 590, y: 330, at: 3.55, label: { x: 614, y: 326, anchor: "start" } },
  { name: "Balaji Hardware", ref: "D3", note: "Hindi · calling now", state: "live", x: 590, y: 410, at: 4.2, label: { x: 614, y: 406, anchor: "start" } },
  { name: "Shree Medicals", ref: "C4", note: "due Thursday", state: "next", x: 440, y: 490, label: { x: 440, y: 526, anchor: "middle" } },
  { name: "Rehman Auto Parts", ref: "B4", note: "due Thursday", state: "next", x: 296, y: 490, label: { x: 296, y: 526, anchor: "middle" } },
];

const stateWords: Record<StopState, string> = {
  done: "ordered",
  rep: "sent to a rep",
  live: "on a call now",
  next: "due",
};

// The stop marker as a small standalone glyph: used in the key, the beat
// sheet and the checklists, so every list speaks the route's language.
function StopGlyph({ state, className }: { state: StopState; className?: string }) {
  const ring = state === "rep" ? "var(--signal)" : "var(--ink)";
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("h-5 w-5 shrink-0", className)}>
      {state === "live" ? (
        <circle cx="12" cy="12" r="10.5" fill="none" stroke="var(--route)" strokeWidth="1.6" />
      ) : null}
      <circle
        cx="12"
        cy="12"
        r="6.5"
        fill="var(--sheet)"
        stroke={ring}
        strokeOpacity={state === "next" ? 0.62 : 1}
        strokeWidth="2.4"
      />
      {state !== "next" ? (
        <circle cx="12" cy="12" r="3" fill={state === "rep" ? "var(--signal)" : "var(--route)"} />
      ) : null}
    </svg>
  );
}

const LOOP = "M150 490 V300 L250 200 H470 L590 320 V410 L510 490 Z";
const DRIVEN = "M150 490 V300 L250 200 H470 L590 320 V410";

function StopMarker({ stop }: { stop: Stop }) {
  const t = stop.at ?? 0;
  const at = (offset = 0) => ({ "--at": `${(t + offset).toFixed(2)}s` }) as React.CSSProperties;
  const ring = stop.state === "rep" ? "var(--signal)" : "var(--ink)";
  const lit = stop.state === "rep" ? "var(--signal)" : "var(--route)";
  return (
    <g>
      {stop.state === "live" ? (
        <>
          <circle className="live-ripple" style={at(0.5)} cx={stop.x} cy={stop.y} r="10" fill="none" stroke="var(--route)" strokeWidth="2" />
          <circle className="live-ripple" style={at(1.9)} cx={stop.x} cy={stop.y} r="10" fill="none" stroke="var(--route)" strokeWidth="2" />
          <circle className="ring-open" style={at()} cx={stop.x} cy={stop.y} r="17" fill="none" stroke="var(--route)" strokeWidth="2" />
        </>
      ) : null}
      {stop.state !== "next" ? (
        <circle className="arrive-ripple" style={at()} cx={stop.x} cy={stop.y} r="10" fill="none" stroke={lit} strokeWidth="2.5" />
      ) : null}
      <circle
        cx={stop.x}
        cy={stop.y}
        r="10"
        fill="var(--sheet)"
        stroke={ring}
        strokeOpacity={stop.state === "next" ? 0.62 : 1}
        strokeWidth="3"
      />
      {stop.state !== "next" ? (
        <circle className="stop-light" style={at(0.12)} cx={stop.x} cy={stop.y} r="4.6" fill={lit} />
      ) : null}
    </g>
  );
}

function StopLabel({ stop }: { stop: Stop }) {
  const quiet = stop.state === "next";
  const at = { "--at": `${((stop.at ?? 0) + 0.15).toFixed(2)}s` } as React.CSSProperties;
  return (
    <g>
      <text
        x={stop.label.x}
        y={stop.label.y}
        textAnchor={stop.label.anchor}
        className="font-sign"
        fontSize="17"
        fontWeight="600"
        fill="var(--ink)"
        fillOpacity={quiet ? 0.62 : 1}
      >
        {stop.name}
        <tspan dx="6" fontWeight="500" fill="var(--ink-soft)">
          {stop.ref}
        </tspan>
      </text>
      <text
        x={stop.label.x}
        y={stop.label.y + 18}
        textAnchor={stop.label.anchor}
        className={cn("font-text", !quiet && "stop-note")}
        style={quiet ? undefined : at}
        fontSize="13"
        fill={stop.state === "rep" ? "var(--signal)" : "var(--ink-soft)"}
        fontWeight={stop.state === "rep" ? 600 : 400}
      >
        {stop.note}
      </text>
    </g>
  );
}

function BeatMap() {
  const cols = ["A", "B", "C", "D", "E"];
  const rows = ["1", "2", "3", "4"];
  return (
    <figure className="relative">
      <svg
        viewBox="0 -8 780 606"
        role="img"
        aria-labelledby="beat-title beat-desc"
        className="h-auto w-full"
      >
        <title id="beat-title">A sample Monday beat for Sharma Distributors</title>
        <desc id="beat-desc">
          A loop route from the depot through seven stores. Gupta General Store, Lakshmi Stores and
          Noor Supermarket have reordered; City Mart was handed to a sales rep; Balaji Hardware is on
          a call now; Shree Medicals and Rehman Auto Parts are due Thursday. Synthetic data.
        </desc>
        <defs>
          <clipPath id="sheet">
            <rect x="24" y="26" width="736" height="540" />
          </clipPath>
        </defs>

        {/* grid references: the frame of a real map sheet */}
        {cols.map((c, i) => (
          <text
            key={c}
            x={24 + 73.6 + i * 147.2}
            y="17"
            textAnchor="middle"
            className="font-sign max-sm:text-[26px]"
            fontSize="12"
            fontWeight="600"
            letterSpacing="0.08em"
            fill="var(--ink-soft)"
          >
            {c}
          </text>
        ))}
        {rows.map((r, i) => (
          <text
            key={r}
            x="11"
            y={26 + 67.5 + i * 135 + 4}
            textAnchor="middle"
            className="font-sign max-sm:text-[26px]"
            fontSize="12"
            fontWeight="600"
            fill="var(--ink-soft)"
          >
            {r}
          </text>
        ))}

        <g clipPath="url(#sheet)">
          <rect x="24" y="26" width="736" height="540" fill="var(--sheet)" />
          {/* faint reference grid */}
          {cols.slice(1).map((c, i) => (
            <line
              key={`v${c}`}
              x1={24 + (i + 1) * 147.2}
              x2={24 + (i + 1) * 147.2}
              y1="26"
              y2="566"
              stroke="var(--ink)"
              strokeOpacity="0.06"
            />
          ))}
          {rows.slice(1).map((r, i) => (
            <line
              key={`h${r}`}
              x1="24"
              x2="760"
              y1={26 + (i + 1) * 135}
              y2={26 + (i + 1) * 135}
              stroke="var(--ink)"
              strokeOpacity="0.06"
            />
          ))}
          {/* terrain */}
          {hills.map((h) =>
            h.radii.map((r, i) => (
              <path
                key={`${h.cx}-${r}`}
                d={contour(h.cx, h.cy, r, h.stretch, h.seed + i * 0.35)}
                fill="none"
                stroke="var(--ink)"
                strokeOpacity={i === h.radii.length - 1 ? 0.17 : 0.12}
                strokeWidth="1"
              />
            )),
          )}
          <path
            d="M24 236 C88 226 96 150 150 120 S248 92 280 26"
            fill="none"
            stroke="var(--route-tint)"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </g>
        <rect
          x="24"
          y="26"
          width="736"
          height="540"
          fill="none"
          stroke="var(--ink)"
          strokeOpacity="0.32"
        />

        {/* cartouche (small screens get an HTML caption instead) */}
        <g className="max-sm:hidden">
          <text x="44" y="62" className="font-sign" fontSize="21" fontWeight="700" fill="var(--ink)">
            Monday beat
          </text>
          <text x="44" y="82" className="font-text" fontSize="12.5" fill="var(--ink-soft)">
            Sharma Distributors · sample data
          </text>
        </g>

        {/* margin furniture */}
        <g className="max-sm:hidden">
          <text x="24" y="588" className="font-text" fontSize="11.5" fill="var(--ink-soft)">
            Schematic, not to scale
          </text>
          <text x="760" y="588" textAnchor="end" className="font-text" fontSize="11.5" fill="var(--ink-soft)">
            Sample edition · synthetic data
          </text>
        </g>

        {/* key */}
        <g className="max-sm:hidden">
          <rect x="612" y="452" width="136" height="104" fill="var(--sheet)" stroke="var(--ink)" strokeOpacity="0.28" />
          <text x="624" y="472" className="font-sign" fontSize="14" fontWeight="700" fill="var(--ink)">
            Key
          </text>
          {(["done", "rep", "live", "next"] as const).map((state, i) => {
            const y = 491 + i * 18;
            return (
              <g key={state}>
                {state === "live" ? (
                  <circle cx="630" cy={y} r="8.5" fill="none" stroke="var(--route)" strokeWidth="1.4" />
                ) : null}
                <circle
                  cx="630"
                  cy={y}
                  r="5.2"
                  fill="var(--sheet)"
                  stroke={state === "rep" ? "var(--signal)" : "var(--ink)"}
                  strokeOpacity={state === "next" ? 0.62 : 1}
                  strokeWidth="2"
                />
                {state !== "next" ? (
                  <circle cx="630" cy={y} r="2.4" fill={state === "rep" ? "var(--signal)" : "var(--route)"} />
                ) : null}
                <text x="646" y={y + 4.2} className="font-text" fontSize="12.5" fill="var(--ink)">
                  {stateWords[state]}
                </text>
              </g>
            );
          })}
        </g>

        {/* route casing: a paper halo lifts the line off the terrain */}
        <path
          d={LOOP}
          fill="none"
          stroke="var(--sheet)"
          strokeWidth="19"
          strokeLinejoin="round"
        />
        {/* the planned loop, always visible */}
        <path
          d={LOOP}
          fill="none"
          stroke="var(--route-tint)"
          strokeWidth="11"
          strokeLinejoin="round"
        />
        {/* the driven part of the loop */}
        <path
          d={DRIVEN}
          pathLength={1}
          className="route-drive"
          fill="none"
          stroke="var(--route)"
          strokeWidth="11"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {/* the call itself, travelling the beat */}
        <g className="call-head" style={{ offsetPath: `path("${DRIVEN}")` }}>
          <circle r="17" fill="var(--route)" fillOpacity="0.16" />
          <circle r="7.5" fill="var(--route)" stroke="var(--sheet)" strokeWidth="3" />
        </g>

        {/* depot */}
        <rect x="136" y="476" width="28" height="28" rx="3" fill="var(--ink)" />
        <rect x="145" y="485" width="10" height="10" fill="var(--sheet)" />
        <text
          x="150"
          y="530"
          textAnchor="middle"
          className="font-sign max-sm:text-[28px]"
          fontSize="17"
          fontWeight="700"
          fill="var(--ink)"
        >
          Depot
        </text>
        <text
          x="150"
          y="548"
          textAnchor="middle"
          className="font-text max-sm:hidden"
          fontSize="13"
          fill="var(--ink-soft)"
        >
          live stock · A4
        </text>

        {stops.map((s) => (
          <StopMarker key={s.name} stop={s} />
        ))}
        <g className="max-sm:hidden">
          {stops.map((s) => (
            <StopLabel key={s.name} stop={s} />
          ))}
        </g>
      </svg>

      {/* Small screens: the map keeps its shape, the stop notes move into a beat sheet. */}
      <figcaption className="mt-4 text-sm text-ink-soft sm:hidden">
        <span className="font-sign text-[1.05rem] font-bold text-ink">Monday beat</span> · Sharma
        Distributors · sample data
      </figcaption>
      <ol className="mt-3 divide-y divide-ink/10 border-y border-ink/10 sm:hidden">
        {stops.map((s) => (
          <li key={s.name} className="flex items-center justify-between gap-4 py-2.5">
            <span className="flex items-center gap-2.5">
              <StopGlyph state={s.state} />
              <span className="font-sign text-[1.05rem] font-semibold">{s.name}</span>
              <span className="text-sm font-medium text-ink-soft">{s.ref}</span>
            </span>
            <span
              className={cn(
                "text-right text-sm",
                s.state === "rep" ? "font-semibold text-signal" : "text-ink-soft",
              )}
            >
              {s.note}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/* -------------------------------------------------------------- sections */

function SectionHead({
  id,
  title,
  copy,
  night = false,
}: {
  id: string;
  title: React.ReactNode;
  copy?: string;
  night?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <h2
        id={id}
        className={cn(
          "font-sign text-[clamp(2.4rem,4.6vw,4rem)] font-semibold leading-[0.96] tracking-[-0.01em] text-balance",
          night ? "text-sheet" : "text-ink",
        )}
      >
        {title}
      </h2>
      {copy ? (
        <p
          className={cn(
            "mt-5 max-w-[40rem] text-[1.15rem] leading-[1.65] text-pretty",
            night ? "text-sheet/80" : "text-ink-soft",
          )}
        >
          {copy}
        </p>
      ) : null}
    </div>
  );
}

function Section({
  id,
  children,
  className,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("border-t border-ink/12", className)}>
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">{children}</div>
    </section>
  );
}

/* legend symbols for the leaks */

function QuietStopSymbol() {
  return (
    <svg viewBox="0 0 56 40" aria-hidden className="h-10 w-14">
      <path d="M2 20 H54" stroke="var(--route-tint)" strokeWidth="7" strokeLinecap="round" />
      <circle cx="28" cy="20" r="9" fill="var(--paper)" stroke="var(--ink)" strokeOpacity="0.45" strokeWidth="2.5" strokeDasharray="3.5 3.5" />
    </svg>
  );
}

function ShortRouteSymbol() {
  return (
    <svg viewBox="0 0 56 40" aria-hidden className="h-10 w-14">
      <path d="M2 20 H22" stroke="var(--route)" strokeWidth="7" strokeLinecap="round" />
      <circle cx="36" cy="20" r="6" fill="var(--paper)" stroke="var(--ink)" strokeOpacity="0.35" strokeWidth="2.5" />
      <circle cx="50" cy="20" r="4.5" fill="var(--paper)" stroke="var(--ink)" strokeOpacity="0.25" strokeWidth="2.5" />
    </svg>
  );
}

function NoStockSymbol() {
  return (
    <svg viewBox="0 0 56 40" aria-hidden className="h-10 w-14">
      <path d="M2 20 H54" stroke="var(--route-tint)" strokeWidth="7" strokeLinecap="round" />
      <circle cx="28" cy="20" r="9" fill="var(--paper)" stroke="var(--signal)" strokeWidth="3" />
      <path d="M24.5 16.5 L31.5 23.5 M31.5 16.5 L24.5 23.5" stroke="var(--signal)" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

const leaks = [
  {
    symbol: <QuietStopSymbol />,
    title: "Stores go quiet between visits",
    copy: "A shelf runs low on a busy day. By the time anyone calls, the order has gone to whoever reached the counter first.",
  },
  {
    symbol: <ShortRouteSymbol />,
    title: "The phone list never reaches the end",
    copy: "A few telecallers can only dial so many accounts a day. The long tail of the beat waits for a call that never comes.",
  },
  {
    symbol: <NoStockSymbol />,
    title: "The caller can't see the warehouse",
    copy: "Your system knows what is low, aging or back in stock. The person on the phone almost never does, so orders get promised that can't ship.",
  },
];

const stations = [
  {
    title: "Stock and history load",
    copy: "Your catalog, live stock levels and each store's order history feed StockLoop.",
  },
  {
    title: "The call is queued",
    copy: "When a store is due on its cycle, or an item it buys runs low, a call goes on the list.",
  },
  {
    title: "The agent rings the store",
    copy: "In the store's language: confirm the usual order line by line, check each one against stock, offer one thing worth offering.",
  },
  {
    title: "Order out, exceptions to a rep",
    copy: "Confirmed lines become an order record. Price asks, disputes and swaps to confirm go to a rep with the call attached.",
  },
];

const transcript = [
  {
    who: "Agent",
    line: "Vanakkam. This is the order line for Sharma Distributors. Same as last week: twelve boxes of Masala Tea 500g and four bags of Premium Rice?",
  },
  { who: "Store", line: "Yes, same as always." },
  {
    who: "Agent",
    line: "The 500g tea is out until next week. I have the 1kg box in stock. Shall I send twelve of those instead?",
  },
  { who: "Store", line: "Okay, send the 1kg." },
  {
    who: "Agent",
    line: "Brand B cooking oil is on offer this week too. Add a couple of cartons?",
  },
  { who: "Store", line: "Not this week." },
  {
    who: "Agent",
    line: "No problem. Twelve boxes of Masala Tea 1kg and four bags of rice on your next delivery. Nandri.",
  },
];

const ledger = [
  {
    today: "Stores reorder when they remember, often from whoever called first.",
    loop: "Every store gets its call on its cycle, and reorders from you first.",
  },
  {
    today: "Slow stock sits in the warehouse until it is written off.",
    loop: "Aging and promo stock gets offered on the calls where it fits.",
  },
  {
    today: "Reps spend the day dialling a routine list.",
    loop: "Routine reorders run themselves. Reps take the calls that need judgment.",
  },
];

const audiences = [
  {
    who: "Distributors",
    gets: "Every store on the beat called on time, every line checked against live stock before it is promised, and a clean order record for each call.",
  },
  {
    who: "Store owners",
    gets: "Nothing to download and no portal to learn. The same phone call they already take, in their own language, at a time that suits the counter.",
  },
  {
    who: "Brands",
    gets: "Distributor reorders that stop leaking to competitors, and promotions that actually get mentioned at the counter instead of dying in a circular.",
  },
];

const trades = [
  {
    name: "FMCG and grocery",
    stops: ["Kirana stores", "Supermarkets", "Pan shops"],
    copy: "Weekly reorder calls that keep fast movers on the shelf and never skip an account.",
    line: "solid",
  },
  {
    name: "Pharma and medical supply",
    stops: ["Chemists", "Clinics", "Hospital stores"],
    copy: "Call pharmacies on cycle, confirm what is actually available, and capture the reorder without growing tele-sales.",
    line: "double",
  },
  {
    name: "Auto and spare parts",
    stops: ["Workshops", "Parts counters", "Fleet yards"],
    copy: "Take parts reorders with live availability, so the counter is never promised a part that isn't on the rack.",
    line: "dashed",
  },
  {
    name: "Building materials and hardware",
    stops: ["Hardware dealers", "Site stores", "Contractors"],
    copy: "Ring dealers and sites before they run short, and move bulk stock before the season turns.",
    line: "ink",
  },
] as const;

function TradeLine({ kind }: { kind: (typeof trades)[number]["line"] }) {
  return (
    <svg viewBox="0 0 240 24" preserveAspectRatio="none" aria-hidden className="h-6 w-full">
      {kind === "solid" ? (
        <path d="M4 12 H236" stroke="var(--route)" strokeWidth="7" strokeLinecap="round" />
      ) : null}
      {kind === "double" ? (
        <>
          <path d="M4 8 H236" stroke="var(--route)" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M4 16 H236" stroke="var(--route)" strokeWidth="3.5" strokeLinecap="round" />
        </>
      ) : null}
      {kind === "dashed" ? (
        <path d="M4 12 H236" stroke="var(--route)" strokeWidth="7" strokeDasharray="14 8" />
      ) : null}
      {kind === "ink" ? (
        <path d="M4 12 H236" stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" />
      ) : null}
    </svg>
  );
}

const controls = [
  "Only promises stock it can see in your system.",
  "Speaks plainly, in the store's own language.",
  "Never negotiates price or credit. Those go to a person.",
  "Every call leaves a record your team can read.",
];

/* ------------------------------------------------------------------ page */

export default function Home() {
  return (
    <div className="font-text bg-paper text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sheet"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-ink/12 bg-paper">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5" aria-label="StockLoop, back to top">
            <LoopMark className="h-8 w-8" />
            <span className="font-sign text-[1.6rem] font-bold leading-none tracking-[-0.01em]">
              StockLoop
            </span>
          </a>
          <nav aria-label="Sections" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[0.98rem] font-medium text-ink-soft transition-colors hover:text-route"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a href="/console" className={cn(button.base, button.primary, "min-h-10 px-4 text-[1.02rem]")}>
            Try the demo
          </a>
        </div>
      </header>

      <main id="main">
        {/* ----------------------------------------------------------- hero */}
        <section id="top" aria-labelledby="hero-title">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:items-center lg:gap-12 lg:pb-28 lg:pt-16">
            <div>
              <h1
                id="hero-title"
                className="font-sign text-[clamp(3.2rem,7vw,5.6rem)] font-semibold leading-[0.92] tracking-[-0.015em] text-balance"
              >
                Don&rsquo;t digitize the store. <span className="text-route">Digitize the call.</span>
              </h1>
              <p className="mt-7 max-w-[33rem] text-[1.2rem] leading-[1.6] text-ink-soft text-pretty">
                StockLoop is an AI voice agent for distributors. It phones every store on your beat in
                the store&rsquo;s own language, confirms the usual order against live stock, and hands
                your reps only the calls that need a human.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="/console" className={cn(button.base, button.primary)}>
                  Try the demo <Arrow />
                </a>
                <a href={CONTACT} className={cn(button.base, button.secondary)}>
                  Talk to us
                </a>
              </div>
              <p className="mt-8 max-w-[30rem] text-[0.98rem] leading-relaxed text-ink-soft">
                Nothing for the store to install. The demo already takes orders in Hindi, Tamil,
                English and Arabic.
              </p>
            </div>
            <DriveWhenSeen>
              <BeatMap />
            </DriveWhenSeen>
          </div>
        </section>

        {/* ------------------------------------------------------------ gap */}
        <Section id="gap">
          <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <SectionHead
              id="gap-title"
              title="Your reorders already run on the phone. That's where they leak."
              copy="Most general-trade stores still order by calling the distributor, or by waiting to be called. The beat only holds if every stop gets its call, and the person calling knows what is really in the warehouse."
            />
            <dl className="divide-y divide-ink/12 border-y border-ink/12">
              {leaks.map((l) => (
                <div key={l.title} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-6 py-8">
                  <div className="pt-1">{l.symbol}</div>
                  <div>
                    <dt className="font-sign text-[1.7rem] font-semibold leading-tight">{l.title}</dt>
                    <dd className="mt-2 max-w-[38rem] text-[1.05rem] leading-[1.65] text-ink-soft">
                      {l.copy}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        {/* ------------------------------------------------------------ how */}
        <Section id="how" className="bg-sheet">
          <SectionHead
            id="how-title"
            title="One call, four stations."
            copy="Every reorder runs the same line, so every store gets the same care and every order lands in the same shape."
          />
          <ol className="mt-16 grid gap-12 md:grid-cols-4 md:gap-8">
            {stations.map((s, i) => {
              const last = i === stations.length - 1;
              return (
                <li key={s.title} className="relative pl-14 md:pl-0 md:pt-16">
                  {!last ? (
                    <span
                      aria-hidden
                      className="absolute left-[10px] top-6 h-[calc(100%+3rem)] w-[7px] bg-route md:left-6 md:top-[10px] md:h-[7px] md:w-[calc(100%+2rem)]"
                    />
                  ) : null}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-0 top-0 h-7 w-7 border-[3px] border-ink",
                      last ? "rounded-[4px] bg-ink" : "rounded-full bg-sheet",
                    )}
                  />
                  <h3 className="font-sign text-[1.6rem] font-semibold leading-tight">{s.title}</h3>
                  <p className="mt-3 text-[1.02rem] leading-[1.65] text-ink-soft">{s.copy}</p>
                </li>
              );
            })}
          </ol>
        </Section>

        {/* ----------------------------------------------------------- call */}
        <Section id="call">
          <SectionHead
            id="call-title"
            title="Listen in on one stop."
            copy="Lakshmi Stores orders tea and rice every week. This week the 500g tea is out. Here is how the agent handles it, and what lands on your desk afterwards."
          />
          <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
            <div>
              <ol className="divide-y divide-ink/10 border-y border-ink/12">
                {transcript.map((t, i) => (
                  <li key={i} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-5 py-4">
                    <span
                      className={cn(
                        "pt-0.5 font-sign text-[1.05rem] font-semibold",
                        t.who === "Agent" ? "text-route" : "text-ink",
                      )}
                    >
                      {t.who}
                    </span>
                    <p
                      className={cn(
                        "text-[1.08rem] leading-[1.6]",
                        t.who === "Agent" ? "text-ink" : "text-ink-soft",
                      )}
                    >
                      {t.line}
                    </p>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                Sample call with synthetic data, translated from Tamil. It is the same scenario the
                demo console runs.
              </p>
            </div>

            <aside
              aria-label="The order record this call produces"
              className="self-start bg-sheet px-6 pt-5 sheet-shadow sm:px-8"
            >
              <p className="flex justify-between gap-4 text-[0.82rem] font-medium text-ink-soft tabular">
                <span>No. SL-0412</span>
                <span>Mon 10:42 · sample</span>
              </p>
              <div className="mt-3 flex items-baseline justify-between gap-4 border-b-2 border-ink pb-3">
                <h3 className="font-sign text-[1.7rem] font-bold leading-none">Order record</h3>
                <span className="font-sign text-[1.05rem] font-semibold text-ink-soft">Monday beat · B2</span>
              </div>
              <dl className="mt-4 grid grid-cols-[6.5rem_minmax(0,1fr)] gap-y-1.5 text-[0.95rem]">
                <dt className="text-ink-soft">Store</dt>
                <dd className="font-medium">Lakshmi Stores · Gandhi Market</dd>
                <dt className="text-ink-soft">Call</dt>
                <dd>Weekly cycle · Tamil</dd>
              </dl>
              <table className="mt-6 w-full text-left text-[0.98rem] tabular">
                <caption className="sr-only">Usual order compared with this week&rsquo;s order</caption>
                <thead>
                  <tr className="border-b border-ink/15 font-sign text-[1rem] font-semibold text-ink-soft">
                    <th scope="col" className="pb-2 font-semibold">Item</th>
                    <th scope="col" className="pb-2 pl-4 text-right font-semibold">Usual</th>
                    <th scope="col" className="pb-2 pl-4 text-right font-semibold">This week</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10">
                  <tr>
                    <th scope="row" className="py-3 font-normal text-ink-soft line-through decoration-ink/40">
                      Masala Tea 500g
                    </th>
                    <td className="py-3 pl-4 text-right text-ink-soft">12 box</td>
                    <td className="py-3 pl-4 text-right text-ink-soft">out</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 font-medium">
                      Masala Tea 1kg
                      <span className="ml-2 inline-block rounded-[3px] bg-route px-1.5 py-0.5 align-[2px] font-sign text-[0.8rem] font-semibold tracking-[0.02em] text-sheet">
                        swapped in
                      </span>
                    </th>
                    <td className="py-3 pl-4 text-right text-ink-soft">&ndash;</td>
                    <td className="py-3 pl-4 text-right font-semibold">12 box</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 font-medium">Premium Rice 25kg</th>
                    <td className="py-3 pl-4 text-right text-ink-soft">4 bag</td>
                    <td className="py-3 pl-4 text-right font-semibold">4 bag</td>
                  </tr>
                </tbody>
              </table>
              <ul className="mt-6 space-y-2 border-t border-ink/15 pt-4 text-[0.95rem] leading-snug">
                <li className="flex gap-2.5">
                  <StopGlyph state="done" />
                  Every line checked against live stock before it was promised
                </li>
                <li className="flex gap-2.5">
                  <StopGlyph state="done" />
                  Oil offer made, declined, noted for next time
                </li>
                <li className="flex gap-2.5">
                  <StopGlyph state="done" />
                  Swap flagged for the rep to confirm on delivery
                </li>
              </ul>
              <div aria-hidden className="-mx-6 mt-6 border-t-2 border-dashed border-ink/25 sm:-mx-8" />
              <p className="py-3 text-center text-[0.8rem] text-ink-soft">Ready for your order system</p>
            </aside>
          </div>
        </Section>

        {/* -------------------------------------------------------- changes */}
        <Section id="changes" className="bg-sheet">
          <SectionHead
            id="changes-title"
            title="What changes when the beat runs on the loop."
          />
          <div className="mt-12 overflow-hidden border-y border-ink/15">
            <div className="hidden grid-cols-2 gap-10 border-b border-ink/15 py-3 font-sign text-[1.05rem] font-semibold md:grid">
              <span className="text-ink-soft">Today</span>
              <span className="text-route">On the loop</span>
            </div>
            {ledger.map((row) => (
              <div
                key={row.today}
                className="grid gap-2 border-b border-ink/10 py-6 last:border-b-0 md:grid-cols-2 md:gap-10"
              >
                <p className="text-[1.05rem] leading-[1.6] text-ink-soft">
                  <span className="font-sign font-semibold md:hidden">Today: </span>
                  {row.today}
                </p>
                <p className="text-[1.15rem] font-medium leading-[1.55] text-ink">
                  <span className="font-sign font-semibold text-route md:hidden">On the loop: </span>
                  {row.loop}
                </p>
              </div>
            ))}
          </div>

          <h3 className="mt-24 max-w-3xl font-sign text-[clamp(1.9rem,3.2vw,2.6rem)] font-semibold leading-tight text-balance">
            Built for the distributor. Easy on the store. Good for the brand.
          </h3>
          <dl className="mt-10">
            <div className="grid gap-4 border-t-[3px] border-ink pt-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
              <dt className="font-sign text-[clamp(1.9rem,3vw,2.4rem)] font-semibold leading-tight">
                For distributors
              </dt>
              <dd className="text-[1.2rem] leading-[1.6] text-ink">
                {audiences[0].gets}{" "}
                <span className="text-ink-soft">
                  Your beat stops depending on who remembered to call whom, and your reps get their day
                  back for the accounts that need a person.
                </span>
              </dd>
            </div>
            <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12">
              {audiences.slice(1).map((a) => (
                <div key={a.who} className="border-t border-ink/25 pt-5">
                  <dt className="font-sign text-[1.5rem] font-semibold">For {a.who.toLowerCase()}</dt>
                  <dd className="mt-2 max-w-[36rem] text-[1.02rem] leading-[1.65] text-ink-soft">{a.gets}</dd>
                </div>
              ))}
            </div>
          </dl>
        </Section>

        {/* --------------------------------------------------------- trades */}
        <Section id="trades">
          <SectionHead
            id="trades-title"
            title="Any trade that ships by the carton."
            copy="If your stores reorder the same lines on a cycle, and someone has to ring them to make it happen, the beat fits."
          />
          <ul className="mt-14 divide-y divide-ink/12 border-y border-ink/12">
            {trades.map((t) => (
              <li
                key={t.name}
                className="grid gap-4 py-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,5fr)] lg:items-center lg:gap-10"
              >
                <h3 className="font-sign text-[1.75rem] font-semibold leading-tight">{t.name}</h3>
                <div>
                  <TradeLine kind={t.line} />
                  <p className="mt-2 flex flex-wrap gap-x-4 text-sm font-medium text-ink-soft">
                    {t.stops.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </p>
                </div>
                <p className="text-[1.02rem] leading-[1.65] text-ink-soft">{t.copy}</p>
              </li>
            ))}
          </ul>
        </Section>

        {/* -------------------------------------------------------- control */}
        <Section id="control" className="bg-sheet">
          <div className="grid gap-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-20">
            <div>
              <SectionHead
                id="control-title"
                title="The agent takes orders. People keep judgment."
                copy="StockLoop is built to make ordering faster, not messier. Anything that needs a decision about money, credit or a relationship stops at a rep, with the whole call attached."
              />
              <ul className="mt-10 space-y-4">
                {controls.map((c) => (
                  <li key={c} className="flex gap-3 text-[1.08rem] leading-snug">
                    <StopGlyph state="done" className="mt-px h-6 w-6" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <aside
              aria-label="A call handed to a rep"
              className="self-start bg-paper px-6 pt-5 sheet-shadow sm:px-8"
            >
              <p className="flex justify-between gap-4 text-[0.82rem] font-medium text-ink-soft tabular">
                <span>No. SL-0415</span>
                <span>Mon 11:06 · sample</span>
              </p>
              <div className="mt-3 flex items-center gap-3 border-b-2 border-signal pb-3">
                <StopGlyph state="rep" className="h-7 w-7" />
                <h3 className="font-sign text-[1.6rem] font-bold leading-none">Handed to a rep</h3>
              </div>
              <dl className="mt-5 space-y-4 text-[1rem] leading-[1.55]">
                <div>
                  <dt className="font-sign text-[1.02rem] font-semibold text-ink-soft">Stop</dt>
                  <dd>City Mart · Mall Road · Monday beat · D3 · English</dd>
                </div>
                <div>
                  <dt className="font-sign text-[1.02rem] font-semibold text-ink-soft">What the store asked</dt>
                  <dd>&ldquo;What&rsquo;s your best price on a full pallet of the detergent?&rdquo;</dd>
                </div>
                <div>
                  <dt className="font-sign text-[1.02rem] font-semibold text-ink-soft">What the agent did</dt>
                  <dd>
                    Took the usual order, quoted no price, and told the store a rep would call back on
                    the pallet.
                  </dd>
                </div>
                <div>
                  <dt className="font-sign text-[1.02rem] font-semibold text-signal">Your rep&rsquo;s next step</dt>
                  <dd className="font-medium">Call City Mart back with a pallet price. The usual order is already placed.</dd>
                </div>
              </dl>
              <div aria-hidden className="-mx-6 mt-6 border-t-2 border-dashed border-ink/25 sm:-mx-8" />
              <p className="py-3 text-center text-[0.8rem] text-ink-soft">
                Sample hand-off with synthetic data, from the demo console
              </p>
            </aside>
          </div>
        </Section>

        {/* ------------------------------------------------------------ cta */}
        <section id="contact" aria-labelledby="contact-title" className="on-night bg-ink text-sheet">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:py-32">
            <div>
              <h2
                id="contact-title"
                className="font-sign text-[clamp(2.8rem,6vw,5.2rem)] font-semibold leading-[0.92] tracking-[-0.015em] text-balance"
              >
                Put one route on the loop. <span className="text-route-night">Keep the rest of the beat as it is.</span>
              </h2>
              <p className="mt-6 max-w-[36rem] text-[1.15rem] leading-[1.65] text-sheet/80">
                Tell us how many stores you serve, which languages they speak, and what you carry.
                We&rsquo;ll walk you through the agent on a beat that looks like yours.
              </p>
            </div>
            <div>
              {/* the loop runs off the sheet and stops at the visitor's store */}
              <div className="flex items-center">
                <svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden className="h-10 min-w-0 flex-1">
                  <path d="M0 20 H200" stroke="var(--route-night)" strokeWidth="9" />
                </svg>
                <svg viewBox="0 0 40 40" aria-hidden className="-ml-1 h-10 w-10 shrink-0">
                  <circle cx="20" cy="20" r="12" fill="var(--ink)" stroke="var(--sheet)" strokeWidth="3.5" />
                </svg>
                <span className="ml-3 font-sign text-[1.15rem] font-semibold text-sheet">Your first store</span>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={CONTACT}
                  className={cn(button.base, button.nightPrimary, "min-h-14 px-7 text-[1.25rem]")}
                >
                  Email hello@stockloop.ai <Arrow />
                </a>
                <a href="/console" className={cn(button.base, button.nightSecondary, "min-h-14 px-7 text-[1.25rem]")}>
                  Try the demo
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="on-night bg-ink text-sheet">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 border-t border-sheet/15 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2.5">
            <svg viewBox="0 0 32 32" aria-hidden className="h-7 w-7">
              <path d="M7 25 V13 L13 7 H25 V19 L19 25 Z" fill="none" stroke="var(--route-night)" strokeWidth="3.4" strokeLinejoin="round" />
              <rect x="3" y="21" width="8" height="8" rx="1.5" fill="var(--sheet)" />
              <circle cx="25" cy="13" r="3.2" fill="var(--ink)" stroke="var(--sheet)" strokeWidth="2.2" />
            </svg>
            <span className="font-sign text-[1.35rem] font-bold">StockLoop</span>
            <span className="ml-3 text-sm text-sheet/70">Good distributors deliver. Great ones never miss a reorder.</span>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-6 text-sm text-sheet/75">
            <a href="#how" className="hover:text-route-night">How it works</a>
            <a href="/console" className="hover:text-route-night">Demo console</a>
            <a href={CONTACT} className="hover:text-route-night">Contact</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
