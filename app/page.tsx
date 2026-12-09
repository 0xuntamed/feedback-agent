// StockLoop landing page. The hero plays one reorder call next to the order
// it builds against live stock; the rest of the page keeps the route-line
// language. All store, product and call data here is synthetic.

import { LiveCall } from "@/components/live-call";
import { StopGlyph } from "@/components/stop-glyph";

const CONTACT = "mailto:hello@stockloop.ai";
const GITHUB = "https://github.com/0xuntamed";

const navLinks = [
  { href: "#gap", label: "The gap" },
  { href: "#how", label: "How it works" },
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
          <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:items-center lg:gap-12 lg:pb-28 lg:pt-16">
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
            <LiveCall />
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
                  <dd>City Mart · Mall Road · English</dd>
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
            <a href={GITHUB} className="hover:text-route-night">Contact</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
