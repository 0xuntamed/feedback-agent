import { buttonVariants } from "@/components/ui/button";
import { SectionLink } from "@/components/ui/section-link";

const navLinks = [
  { targetId: "product", label: "Product" },
  { targetId: "how", label: "How it works" },
  { targetId: "use-cases", label: "Use cases" },
  { targetId: "trust", label: "Control" },
  { targetId: "contact", label: "Contact" },
];

const gapPoints = [
  {
    title: "Stores forget to reorder",
    copy: "A shelf runs low on a busy day. By the time anyone calls, the order has gone to whoever reached them first.",
  },
  {
    title: "Telecallers can't reach everyone",
    copy: "A few reps can only dial so many accounts a day. The long tail of stores goes quiet between visits.",
  },
  {
    title: "Stock signals never reach the call",
    copy: "Your warehouse knows what is low, aging, or back in stock. The person on the phone almost never does.",
  },
];

const workflow = [
  {
    step: "01",
    title: "Stock signals build",
    copy: "Your catalog, live stock levels, and each store's order history flow into StockLoop.",
  },
  {
    step: "02",
    title: "A call gets triggered",
    copy: "When a store is due to reorder or an item runs low, the agent queues a call automatically.",
  },
  {
    step: "03",
    title: "StockLoop calls the store",
    copy: "The agent calls in the store's language, takes the reorder, and offers what is low or on promo.",
  },
  {
    step: "04",
    title: "Orders sync, exceptions route",
    copy: "Confirmed orders push to your system. Price disputes and unusual requests go to a rep.",
  },
];

const actions = [
  "Places and takes reorders",
  "Checks live stock before promising",
  "Offers low and aging stock",
  "Routes exceptions to a rep",
];

const comparison = [
  {
    without: "Stores reorder only when they remember, often from someone else.",
    with: "Stores get a timely call and reorder from you first.",
  },
  {
    without: "Slow-moving stock sits on the shelf until it is written off.",
    with: "Aging stock gets offered to the right accounts while it still sells.",
  },
  {
    without: "Reps burn the day dialing a routine call list.",
    with: "The agent handles routine reorders; reps work the deals that need them.",
  },
];

const useCases = [
  {
    label: "FMCG",
    title: "FMCG and grocery distributors",
    copy: "Keep kirana and retail shelves stocked with weekly reorder calls that never miss an account.",
  },
  {
    label: "Pharma",
    title: "Pharma and medical supply",
    copy: "Call pharmacies on cycle, confirm availability, and capture reorders without growing the tele-sales team.",
  },
  {
    label: "Parts",
    title: "Auto and spare parts",
    copy: "Take parts reorders over the phone with live availability, so counters never over-promise stock.",
  },
  {
    label: "Build",
    title: "Building materials and hardware",
    copy: "Ring sites and dealers before they run short, and move bulk stock before the season turns.",
  },
];

const scriptQuestions = [
  "You usually take 20 cartons of this. Want the same again this week?",

  "I have an offer on a fast-mover. Shall I add a couple of cartons?",
];

const controls = [
  "Only promises stock it can verify.",
  "Plain language in the store's own tongue.",
  "Rep hand-off for pricing and disputes.",
];

function cn(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function ButtonLink({
  href,
  targetId,
  children,
  variant = "primary",
  className,
}: {
  href?: string;
  targetId?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  if (targetId) {
    return (
      <SectionLink
        targetId={targetId}
        className={buttonVariants({ variant, className })}
      >
        {children}
      </SectionLink>
    );
  }

  return (
    <a href={href ?? "/"} className={buttonVariants({ variant, className })}>
      {children}
    </a>
  );
}

// Recurring signature mark that opens each section — a short warm rule,
// not a text kicker.
function Motif({ dark = false }: { dark?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "mb-6 block h-[3px] w-12 rounded-full",
        dark ? "bg-[#D8B69F]" : "bg-[#9A5C43]",
      )}
    />
  );
}

function SectionIntro({
  title,
  copy,
  center = false,
  dark = false,
}: {
  title: string;
  copy?: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center")}>
      <span className={cn(center && "flex justify-center")}>
        <Motif dark={dark} />
      </span>
      <h2
        className={cn(
          "text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.025em] sm:text-5xl",
          dark ? "text-[#FBF7EF]" : "text-[#171411]",
        )}
      >
        {title}
      </h2>
      {copy ? (
        <p
          className={cn(
            "mt-5 text-pretty text-lg leading-8",
            dark ? "text-[#E6D8C6]/78" : "text-[#514840]/80",
          )}
        >
          {copy}
        </p>
      ) : null}
    </div>
  );
}

function ProductConsole() {
  return (
    <div className="mx-auto mt-16 max-w-6xl overflow-hidden rounded-[36px] border border-[#171411]/10 bg-[#FBF7EF] lifted-shadow">
      <div className="grid gap-0 lg:grid-cols-[0.95fr_1.2fr_0.85fr]">
        <div className="border-b border-[#171411]/10 p-7 lg:border-b-0 lg:border-r">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#8F513D]">
            Call opening
          </p>
          <p className="mt-5 text-2xl font-semibold leading-snug tracking-[-0.01em] text-[#171411]">
            &quot;Hi, this is the ordering line for Sharma Distributors. Ready to
            take your reorder?&quot;
          </p>
          <div className="mt-8 h-px bg-[#171411]/10" />
          <p className="mt-5 text-sm leading-6 text-[#514840]/75">
            Preferred language: Hindi. Tone: short, friendly, quick.
          </p>
        </div>

        <div className="border-b border-[#171411]/10 p-7 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#6C7565]">
                Order summary
              </p>
              <p className="mt-2 text-2xl font-semibold tracking-[-0.01em] text-[#171411]">
                18 cartons, one flag
              </p>
            </div>
            <span className="rounded-full bg-[#E1E8D9] px-4 py-2 text-xs font-semibold text-[#56634E]">
              Sync
            </span>
          </div>

          <div className="mt-8 space-y-5">
            {[
              ["Reorder", "18 cartons across 4 SKUs"],
              ["Upsell", "Added promo item, +2 cartons"],
              ["Flag", "Wants price on a bulk pallet"],
            ].map(([label, value]) => (
              <div key={label} className="grid grid-cols-[110px_1fr] gap-4 border-t border-[#171411]/10 pt-5">
                <span className="text-sm text-[#514840]/65">{label}</span>
                <span className="text-sm font-semibold text-[#171411]">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#211D19] p-7 text-[#FBF7EF] lg:rounded-r-[36px]">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#E6D8C6]/60">
            Routed to human
          </p>
          <p className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.02em]">Sales rep</p>
          <p className="mt-4 text-sm leading-6 text-[#E6D8C6]/75">
            A rep gets the order, the transcript, and the bulk-pricing request.
          </p>
          <div className="mt-8 rounded-[24px] border border-[#FBF7EF]/12 bg-[#FBF7EF]/[0.04] p-4">
            <p className="text-sm font-semibold">Next step</p>
            <p className="mt-2 text-sm leading-6 text-[#E6D8C6]/75">
              Call back with pallet pricing today.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PersonShape({ label, index }: { label: string; index: number }) {
  const colors = [
    "bg-[#A8735E]",
    "bg-[#707966]",
    "bg-[#93624E]",
    "bg-[#667984]",
  ];

  return (
    <div className="relative h-36 w-36 shrink-0">
      <div className="absolute inset-0 rounded-full border border-[#9C614A]/20" />
      <div
        className={cn(
          "absolute inset-3 overflow-hidden rounded-full shadow-[0_22px_50px_rgba(28,23,19,0.18)]",
          colors[index],
        )}
      >
        <div className="absolute left-1/2 top-7 h-16 w-16 -translate-x-1/2 rounded-full bg-[#F1D2BD]/85" />
        <div className="absolute bottom-0 left-1/2 h-20 w-24 -translate-x-1/2 rounded-t-full bg-[#E5BFA8]/85" />
      </div>
      <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-[#171411] px-4 py-2 text-xs font-semibold text-[#FBF7EF]">
        {label}
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F2ECE3] text-[#171411]">
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-[#171411]/10 bg-[#FBF7EF]/85 px-3 py-3 shadow-[0_18px_50px_rgba(28,23,19,0.12)] backdrop-blur-xl">
          <SectionLink
            targetId="top"
            className="flex items-center gap-3 rounded-full px-2"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#171411] text-sm font-semibold text-[#FBF7EF]">
              SL
            </span>
            <span className="font-semibold tracking-[-0.01em]">StockLoop</span>
          </SectionLink>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 text-sm text-[#514840]/80 lg:flex">
            {navLinks.map((link) => (
              <SectionLink
                key={link.targetId}
                targetId={link.targetId}
                className="transition-colors hover:text-[#171411]"
              >
                {link.label}
              </SectionLink>
            ))}
          </nav>

          <div className="hidden lg:block">
            <ButtonLink targetId="contact">Book a demo</ButtonLink>
          </div>

          <details className="relative lg:hidden">
            <summary className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-full border border-[#171411]/10 bg-[#F2ECE3]">
              <span className="sr-only">Open menu</span>
              <span className="h-0.5 w-4 rounded-full bg-[#171411] shadow-[0_6px_0_#171411]" />
            </summary>
            <div className="absolute right-0 top-14 w-56 rounded-[26px] border border-[#171411]/10 bg-[#FBF7EF] p-3 shadow-[0_22px_60px_rgba(28,23,19,0.16)]">
              {navLinks.map((link) => (
                <SectionLink
                  key={link.targetId}
                  targetId={link.targetId}
                  className="block w-full rounded-full px-4 py-3 text-left text-sm text-[#514840] hover:bg-[#F2ECE3]"
                >
                  {link.label}
                </SectionLink>
              ))}
              <ButtonLink targetId="contact" className="mt-2 w-full">
                Book a demo
              </ButtonLink>
            </div>
          </details>
        </div>
      </header>

      <section id="top" className="relative isolate overflow-hidden px-4 pb-24 pt-36 grain-overlay">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#F2ECE3_0%,#E8DED3_100%)]" />
        <div className="absolute inset-0 -z-10 hero-glow" />
        <div className="absolute left-1/2 top-24 -z-10 h-[580px] w-[580px] -translate-x-1/2 rounded-full border border-[#9C614A]/14 animate-drift" />
        <div className="absolute left-1/2 top-40 -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full border border-[#9C614A]/16" />

        <div className="mx-auto max-w-6xl text-center">
          <h1 className="animate-rise-in mx-auto max-w-5xl text-balance text-6xl font-semibold leading-[0.95] tracking-[-0.035em] sm:text-7xl lg:text-[7.5rem]">
            The Reorder Gap
          </h1>
          <p className="stagger-2 mx-auto mt-7 max-w-2xl text-pretty text-xl leading-8 text-[#514840]/85">
            StockLoop runs your reorder phone lines with an AI voice agent. It calls stores on their cycle, knows what is low, takes the order, and syncs it straight into your system.
          </p>
          <div className="stagger-3 mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink targetId="how" className="w-full max-w-xs sm:w-auto">
              See how it works
            </ButtonLink>
            <ButtonLink targetId="use-cases" variant="secondary" className="w-full max-w-xs sm:w-auto">
              Explore use cases
            </ButtonLink>
          </div>
          <p className="stagger-3 mt-6">
            <a
              href="/console"
              className="text-sm font-semibold text-[#8F513D] underline decoration-[#8F513D]/30 underline-offset-[6px] transition-colors hover:text-[#171411] hover:decoration-[#171411]/40"
            >
              Try the live sales-desk console →
            </a>
          </p>
        </div>

        <div className="stagger-4">
          <ProductConsole />
        </div>
      </section>

      <section id="product" className="border-y border-[#171411]/10 bg-[#FBF7EF] px-4 py-28">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionIntro
            title="Your reorders still live on the phone."
            copy="Stores run low, reps run out of hours, and your stock data never makes it onto the call. The Reorder Gap is where easy sales quietly go to a competitor."
          />

          <div className="space-y-5">
            {gapPoints.map((item, index) => (
              <article
                key={item.title}
                className={cn(
                  "rounded-[28px] border p-7 transition-transform duration-300 hover:-translate-y-1",
                  index === 1
                    ? "border-[#171411]/10 bg-[#211D19] text-[#FBF7EF] shadow-[0_24px_60px_rgba(28,23,19,0.16)]"
                    : "border-[#171411]/10 bg-[#F2ECE3] lifted-shadow",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "mb-5 block h-[3px] w-9 rounded-full",
                    index === 1 ? "bg-[#D8B69F]" : "bg-[#9A5C43]/60",
                  )}
                />
                <h3 className="text-2xl font-semibold tracking-[-0.015em]">{item.title}</h3>
                <p className={cn("mt-3 text-pretty leading-7", index === 1 ? "text-[#E6D8C6]/78" : "text-[#514840]/78")}>
                  {item.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="px-4 py-28">
        <div className="mx-auto max-w-6xl">
          <SectionIntro
            title="A clear path from stock signal to synced order."
            copy="Simple enough for a busy sales desk, and quick enough that stores actually stay on the line."
            center
          />

          <div className="mt-16 grid gap-4 lg:grid-cols-4">
            {workflow.map((item, index) => (
              <article
                key={item.step}
                className="group relative rounded-[28px] border border-[#171411]/10 bg-[#FBF7EF] p-7 lifted-shadow transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#211D19] text-sm font-semibold text-[#FBF7EF]">
                  {item.step}
                </span>
                {index < workflow.length - 1 ? (
                  <span aria-hidden className="absolute right-6 top-11 hidden text-[#9A5C43]/40 lg:block">
                    →
                  </span>
                ) : null}
                <h3 className="mt-8 text-xl font-semibold tracking-[-0.015em]">{item.title}</h3>
                <p className="mt-3 text-pretty leading-7 text-[#514840]/76">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#E8DED3] px-4 py-28">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionIntro
              title="It calls, takes the order, checks stock, and routes."
              copy="The agent is not your sales team. It handles the routine reorder calls so your reps spend their time where deals are actually made."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              {actions.map((action) => (
                <span key={action} className="rounded-full border border-[#171411]/10 bg-[#FBF7EF] px-5 py-3 text-sm font-semibold text-[#514840]">
                  {action}
                </span>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-[#171411]/10 bg-[#FBF7EF] lifted-shadow">
            <div className="grid grid-cols-2 border-b border-[#171411]/10 text-sm font-semibold">
              <div className="border-r border-[#171411]/10 px-6 py-5 text-[#6E635A]">Without StockLoop</div>
              <div className="bg-[#FBEFE6] px-6 py-5 text-[#8F513D]">With StockLoop</div>
            </div>
            {comparison.map((row) => (
              <div key={row.without} className="grid grid-cols-2 border-b border-[#171411]/10 last:border-b-0">
                <p className="border-r border-[#171411]/10 px-6 py-6 text-pretty leading-7 text-[#514840]/60">{row.without}</p>
                <p className="bg-[#FBEFE6]/60 px-6 py-6 text-pretty font-medium leading-7 text-[#171411]">{row.with}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="use-cases" className="px-4 py-28">
        <div className="mx-auto max-w-6xl">
          <SectionIntro
            title="Built for businesses that live and die by the reorder."
            copy="Different products, same truth: the order goes to whoever reaches the store first."
          />

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {useCases.map((item, index) => (
              <article
                key={item.title}
                className="rounded-[32px] border border-[#171411]/10 bg-[#FBF7EF] p-7 lifted-shadow transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="grid gap-7 sm:grid-cols-[150px_1fr] sm:items-center">
                  <PersonShape label={item.label} index={index} />
                  <div>
                    <h3 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">{item.title}</h3>
                    <p className="mt-4 text-pretty leading-7 text-[#514840]/76">{item.copy}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="trust" className="bg-[#211D19] px-4 py-28 text-[#FBF7EF]">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <SectionIntro
            title="AI should make ordering faster, not messier."
            copy="The agent only confirms what is actually in stock, speaks plainly in the store's language, and hands off to a rep the moment a call needs human judgment."
            dark
          />
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {controls.map((item) => (
              <div key={item} className="flex items-start gap-4 rounded-[24px] border border-[#FBF7EF]/10 bg-[#2C2722] p-6">
                <span aria-hidden className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#D8B69F]" />
                <p className="text-pretty leading-7 text-[#E6D8C6]/82">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FBF7EF] px-4 py-28">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionIntro
            title="A call that gets to the order fast."
            copy="It opens friendly, confirms the usual, nudges what is low or on offer, and lets the store add or cut in seconds."
          />

          <div className="rounded-[32px] border border-[#171411]/10 bg-[#F2ECE3] p-6 lifted-shadow sm:p-7">
            <p className="rounded-[26px] bg-[#211D19] p-6 text-xl leading-8 tracking-[-0.01em] text-[#FBF7EF]">
              &quot;Hello, this is the ordering line for Sharma Distributors. Quick reorder check, is now a good time?&quot;
            </p>
            <div className="mt-5 space-y-3">
              {scriptQuestions.map((question) => (
                <p key={question} className="rounded-[22px] border border-[#171411]/10 bg-[#FBF7EF] px-5 py-4 text-pretty leading-7 text-[#514840]">
                  {question}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="px-4 py-28">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[40px] bg-[#A8735E] px-7 py-14 shadow-[0_26px_70px_rgba(79,50,40,0.22)] sm:px-14">
          <div className="absolute -right-16 -top-16 -z-0 h-64 w-64 rounded-full bg-[#C08A6F]/40 blur-2xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <Motif />
              <h2 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-[#171411] sm:text-6xl">
                Turn missed reorders into captured orders.
              </h2>
              <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-[#2E231D]/80">
                Reach every account on time, move the right stock, and free your reps for the deals that matter.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="mailto:hello@stockloop.ai">Book a demo</ButtonLink>
              <ButtonLink targetId="product" variant="secondary">
                View product story
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#171411] px-4 py-16 text-[#FBF7EF]">
        <div className="mx-auto max-w-6xl">
          <p className="max-w-3xl text-balance text-4xl font-semibold leading-[1.1] tracking-[-0.025em] sm:text-5xl">
            Good distributors deliver. Great ones never miss a reorder.
          </p>
          <div className="mt-12 grid gap-10 border-t border-[#FBF7EF]/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[#E6D8C6]/50">StockLoop</p>
              <p className="mt-4 leading-7 text-[#E6D8C6]/70">
                Agentic reorder calls for distributors, wholesalers, and manufacturers.
              </p>
            </div>
            {[
              ["Product", "Product", "How it works", "Use cases"],
              ["Control", "Rep hand-off", "Sample call", "Book a demo"],
              ["Contact", "hello@stockloop.ai", "Available for pilots", "Portfolio concept"],
            ].map(([heading, first, second, third]) => (
              <div key={heading}>
                <p className="text-sm font-semibold uppercase tracking-wide text-[#E6D8C6]/50">{heading}</p>
                <div className="mt-4 flex flex-col gap-3 text-[#E6D8C6]/74">
                  <span>{first}</span>
                  <span>{second}</span>
                  <span>{third}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-[#E6D8C6]/48">
            &copy; 2026 StockLoop. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
