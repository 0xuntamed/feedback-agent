import Link from "next/link";

const navLinks = [
  { href: "#product", label: "Product" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#use-cases", label: "Use cases" },
  { href: "#trust", label: "Trust" },
  { href: "#contact", label: "Contact" },
];

const painPoints = [
  {
    title: "People leave with questions",
    copy:
      "After a visit or service call, small worries often show up later, when no one is checking in.",
  },
  {
    title: "Feedback appears too late",
    copy:
      "Teams usually hear the truth only when a review is posted or a complaint has already grown.",
  },
  {
    title: "Trust drops quietly",
    copy:
      "Even good service can feel unfinished when the relationship stops the moment someone walks out.",
  },
];

const steps = [
  {
    step: "01",
    title: "Visit ends",
    copy:
      "A person finishes an appointment, treatment, or service visit and goes back to their day.",
  },
  {
    step: "02",
    title: "Team adds a short summary",
    copy:
      "Your staff leaves a simple note so the check-in stays relevant, gentle, and easy to trust.",
  },
  {
    step: "03",
    title: "AI follows up in their language",
    copy:
      "The assistant calls with a calm script, asks a few short questions, and listens for concerns.",
  },
  {
    step: "04",
    title: "Humans step in when needed",
    copy:
      "Important issues are flagged, logged, and routed back to your team before they turn into bigger problems.",
  },
];

const useCases = [
  {
    title: "Hospitals and clinics",
    copy:
      "Check on recovery, catch discomfort early, and help people feel cared for after they leave.",
  },
  {
    title: "Dental practices",
    copy:
      "Make sure instructions are clear, pain is manageable, and anxious patients feel supported.",
  },
  {
    title: "Med spas",
    copy:
      "Create a more personal aftercare experience and invite honest feedback while it still helps.",
  },
  {
    title: "Home and service businesses",
    copy:
      "Follow up after installs, repairs, or visits so customers know the job still matters to you.",
  },
];

const comparison = [
  {
    left: "People wonder who to call when something feels off.",
    right: "People get a clear check-in and know someone is still paying attention.",
  },
  {
    left: "Feedback shows up only in missed renewals, bad reviews, or angry calls.",
    right: "Concerns surface earlier, while your team still has time to respond well.",
  },
  {
    left: "Staff spend time chasing updates without context.",
    right: "Teams only step in when there is a real need, with notes already prepared.",
  },
];

function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CF4500]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F0EE]";
  const styles =
    variant === "primary"
      ? "bg-[#141413] text-[#F3F0EE] shadow-[0_14px_30px_rgba(20,20,19,0.14)] hover:-translate-y-0.5 hover:bg-black"
      : "border border-black/10 bg-[#FCFBFA] text-[#141413] hover:-translate-y-0.5 hover:border-black/20 hover:bg-white";

  return (
    <Link href={href} className={`${base} ${styles} ${className}`.trim()}>
      {children}
    </Link>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-black/8 bg-[#FCFBFA] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#CF4500] shadow-[0_8px_20px_rgba(20,20,19,0.05)]">
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-[#F3F0EE] text-[#141413]">
      <div className="relative isolate">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(circle_at_top_right,rgba(243,115,56,0.16),transparent_32%),radial-gradient(circle_at_top_left,rgba(207,69,0,0.08),transparent_22%)]" />

        <header className="relative z-20 mx-auto w-full max-w-[1280px] px-4 pt-5 sm:px-6 lg:px-8">
          <div className="lifted-shadow rounded-[999px] border border-black/8 bg-[#FCFBFA]/95 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-[#FCFBFA]/80">
            <div className="flex items-center justify-between gap-3">
              <Link
                href="#top"
                className="inline-flex items-center gap-3 rounded-full px-2 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CF4500]/40"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#141413] text-sm font-semibold text-[#F3F0EE]">
                  CL
                </span>
                <span className="text-base font-semibold tracking-[-0.03em]">
                  CareLoop
                </span>
              </Link>

              <nav
                aria-label="Primary"
                className="hidden items-center gap-7 text-sm text-black/70 lg:flex"
              >
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="transition-colors hover:text-[#141413]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="hidden lg:block">
                <ButtonLink href="#contact">Book a demo</ButtonLink>
              </div>

              <details className="group relative lg:hidden">
                <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-black/8 bg-[#F3F0EE] text-[#141413] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CF4500]/40">
                  <span className="sr-only">Open menu</span>
                  <div className="flex flex-col gap-1.5">
                    <span className="block h-0.5 w-4 rounded-full bg-current" />
                    <span className="block h-0.5 w-4 rounded-full bg-current" />
                  </div>
                </summary>
                <div className="lifted-shadow absolute right-0 top-14 w-[220px] rounded-[28px] border border-black/8 bg-[#FCFBFA] p-3">
                  <div className="flex flex-col gap-1">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="rounded-[18px] px-3 py-2 text-sm text-black/75 transition hover:bg-[#F3F0EE] hover:text-[#141413]"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                  <ButtonLink href="#contact" className="mt-3 w-full">
                    Book a demo
                  </ButtonLink>
                </div>
              </details>
            </div>
          </div>
        </header>

        <section
          id="top"
          className="relative mx-auto grid w-full max-w-[1280px] gap-14 px-4 pb-16 pt-10 sm:px-6 md:pb-24 md:pt-14 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:px-8 lg:pt-20"
        >
          <div className="animate-rise-in relative z-10">
            <SectionLabel>• POST-VISIT TRUST</SectionLabel>
            <h1 className="mt-7 max-w-[11ch] text-balance text-[3rem] font-semibold leading-[0.92] tracking-[-0.055em] sm:text-[4.5rem] lg:text-[5.4rem]">
              The service shouldn&apos;t end when the visit does.
            </h1>
            <p className="mt-6 max-w-[34rem] text-pretty text-lg leading-8 text-black/72 sm:text-xl">
              AI follow-up calls in a person&apos;s preferred language check how
              they are doing, capture honest feedback, and alert the team when
              help is needed.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#how-it-works">See the flow</ButtonLink>
              <ButtonLink href="#use-cases" variant="secondary">
                Explore use cases
              </ButtonLink>
            </div>
            <p className="mt-5 max-w-[38rem] text-sm leading-6 text-black/62">
              Built for hospitals, clinics, and service teams that want to stay
              present after the visit.
            </p>
          </div>

          <div className="relative min-h-[540px] lg:min-h-[660px]">
            <div className="animate-drift absolute right-[6%] top-3 h-[420px] w-[420px] rounded-full border orbital-stroke" />
            <div className="animate-float-soft absolute left-[6%] top-28 h-[250px] w-[250px] rounded-full border orbital-stroke" />
            <div className="absolute left-[8%] top-[12%] h-4 w-4 rounded-full bg-[#CF4500]" />
            <div className="absolute right-[16%] top-[58%] h-3 w-3 rounded-full bg-[#F37338]" />

            <div className="lifted-shadow animate-rise-in absolute left-0 top-16 flex h-[138px] w-[138px] flex-col justify-between rounded-full border border-black/8 bg-[#FCFBFA] p-5">
              <span className="text-xs uppercase tracking-[0.16em] text-black/45">
                Response
              </span>
              <span className="text-3xl font-semibold tracking-[-0.05em]">
                92%
              </span>
              <span className="text-sm text-black/62">Reached within 24h</span>
            </div>

            <div className="lifted-shadow absolute bottom-10 left-[4%] flex w-[180px] items-center gap-3 rounded-full border border-black/8 bg-[#FCFBFA] px-4 py-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#141413] text-xs font-semibold text-[#F3F0EE]">
                HUMAN
              </span>
              <div>
                <p className="text-sm font-medium">Escalation ready</p>
                <p className="text-xs text-black/58">A person steps in fast</p>
              </div>
            </div>

            <div className="absolute right-0 top-0 h-[180px] w-[180px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(243,115,56,0.28),rgba(243,115,56,0.1),transparent_72%)]" />

            <div className="lifted-shadow grain-overlay absolute bottom-8 right-[10%] w-full max-w-[520px] overflow-hidden rounded-[40px] border border-black/8 bg-[#FCFBFA] p-5 sm:p-6">
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-black/52">
                    Today&apos;s follow-up
                  </p>
                  <h2 className="mt-1 text-[1.8rem] font-semibold tracking-[-0.05em]">
                    Care that keeps going
                  </h2>
                </div>
                <span className="rounded-full border border-[#F37338]/30 bg-[#F37338]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#CF4500]">
                  Live flow
                </span>
              </div>

              <div className="relative z-10 mt-6 grid gap-4 md:grid-cols-[0.82fr_1.18fr]">
                <div className="rounded-[32px] bg-[linear-gradient(180deg,#E2C1AF_0%,#B07A63_100%)] p-3">
                  <div className="relative flex aspect-[0.88] items-end overflow-hidden rounded-[28px] bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.55),transparent_30%),linear-gradient(180deg,#C99279_0%,#8A5845_100%)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(255,255,255,0.2),transparent_30%)]" />
                    <div className="mx-auto mb-0 h-[78%] w-[78%] rounded-t-full bg-[linear-gradient(180deg,#F6D7C7_0%,#E4B89F_100%)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.22)]" />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="rounded-[28px] border border-black/8 bg-[#F3F0EE] p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium">Call summary</p>
                        <p className="text-sm text-black/58">
                          Preferred language: Arabic
                        </p>
                      </div>
                      <span className="rounded-full bg-[#141413] px-3 py-1 text-xs font-medium text-[#F3F0EE]">
                        Calm tone
                      </span>
                    </div>
                    <div className="mt-4 space-y-2 text-sm text-black/72">
                      <p className="rounded-[20px] bg-[#FCFBFA] px-3 py-2">
                        Feeling better. Still has a question about medication.
                      </p>
                      <p className="rounded-[20px] bg-[#FCFBFA] px-3 py-2">
                        Asked for a call back from the care team tomorrow.
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-[26px] border border-black/8 bg-white/60 p-4">
                      <p className="text-xs uppercase tracking-[0.16em] text-black/45">
                        Feedback captured
                      </p>
                      <p className="mt-2 text-lg font-semibold tracking-[-0.04em]">
                        Honest and early
                      </p>
                    </div>
                    <div className="rounded-[26px] border border-[#F37338]/25 bg-[#FFF0E8] p-4">
                      <p className="text-xs uppercase tracking-[0.16em] text-[#CF4500]">
                        Hand-off
                      </p>
                      <p className="mt-2 text-lg font-semibold tracking-[-0.04em]">
                        Routed to a human
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="product"
          className="relative mx-auto w-full max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="pointer-events-none absolute left-4 top-6 text-[4.5rem] font-semibold tracking-[-0.09em] text-black/[0.035] sm:text-[7rem]">
            GAP
          </div>
          <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
            <div className="relative">
              <SectionLabel>Why it matters</SectionLabel>
              <h2 className="mt-6 max-w-[12ch] text-balance text-4xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-5xl">
                The gap is not the visit. It is the silence after it.
              </h2>
              <p className="mt-5 max-w-[32rem] text-lg leading-8 text-black/68">
                Many businesses deliver good care or good service, then go quiet
                too soon. That quiet space is where confusion, frustration, and
                missed trust can grow.
              </p>
            </div>

            <div className="grid gap-5">
              {painPoints.map((item, index) => (
                <article
                  key={item.title}
                  className={`lifted-shadow relative overflow-hidden rounded-[40px] border border-black/8 p-7 sm:p-8 ${
                    index === 1
                      ? "bg-[#141413] text-[#F3F0EE]"
                      : "bg-[#FCFBFA]"
                  }`}
                >
                  <div className="absolute right-6 top-6 h-16 w-16 rounded-full border border-[#F37338]/25" />
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                        index === 1
                          ? "bg-[#F37338] text-[#141413]"
                          : "bg-[#141413] text-[#F3F0EE]"
                      }`}
                    >
                      0{index + 1}
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold tracking-[-0.04em]">
                        {item.title}
                      </h3>
                      <p
                        className={`mt-3 max-w-[30rem] text-base leading-7 ${
                          index === 1 ? "text-[#F3F0EE]/72" : "text-black/68"
                        }`}
                      >
                        {item.copy}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="mx-auto w-full max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <SectionLabel>How it works</SectionLabel>
              <h2 className="mt-6 max-w-[11ch] text-balance text-4xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-5xl">
                A soft hand-off from visit to follow-up.
              </h2>
            </div>
            <p className="max-w-[32rem] text-lg leading-8 text-black/66">
              The flow is simple on purpose. Teams should not need more work to
              create a better aftercare experience.
            </p>
          </div>

          <div className="relative mt-14">
            <div className="absolute left-6 right-6 top-9 hidden h-px bg-[linear-gradient(90deg,rgba(243,115,56,0.12),rgba(243,115,56,0.55),rgba(243,115,56,0.12))] lg:block" />
            <div className="grid gap-5 lg:grid-cols-4">
              {steps.map((item, index) => (
                <article
                  key={item.step}
                  className={`lifted-shadow relative overflow-hidden rounded-[36px] border border-black/8 p-6 sm:p-7 ${
                    index % 2 === 0 ? "bg-[#FCFBFA]" : "bg-[#F8F2EE]"
                  }`}
                >
                  <div className="absolute right-5 top-5 h-10 w-10 rounded-full border orbital-stroke" />
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#141413] text-sm font-semibold text-[#F3F0EE]">
                      {item.step}
                    </span>
                    <div className="hidden h-px flex-1 bg-[linear-gradient(90deg,rgba(243,115,56,0.4),transparent)] lg:block" />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.04em]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-black/68">
                    {item.copy}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
            <div>
              <SectionLabel>What it does</SectionLabel>
              <h2 className="mt-6 max-w-[11ch] text-balance text-4xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-5xl">
                It checks in, listens, records, and routes.
              </h2>
              <p className="mt-5 max-w-[32rem] text-lg leading-8 text-black/66">
                FollowLoop keeps the conversation short and useful. It does not
                try to replace your team. It helps your team know when to step
                in.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {["Checks in", "Listens", "Captures feedback", "Routes issues"].map(
                  (item) => (
                    <div
                      key={item}
                      className="rounded-[26px] border border-black/8 bg-[#FCFBFA] px-4 py-4 text-base font-medium"
                    >
                      {item}
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="lifted-shadow overflow-hidden rounded-[40px] border border-black/8 bg-[#FCFBFA]">
              <div className="grid border-b border-black/8 bg-[#F8F2EE] md:grid-cols-2">
                <div className="border-b border-black/8 px-6 py-5 md:border-b-0 md:border-r">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-black/45">
                    Without follow-up
                  </p>
                </div>
                <div className="px-6 py-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#CF4500]">
                    With FollowLoop
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2">
                {comparison.map((row, index) => (
                  <div key={row.left} className="contents">
                    <div
                      className={`border-black/8 px-6 py-6 text-base leading-7 text-black/65 ${
                        index < comparison.length - 1 ? "border-b" : ""
                      } md:border-r`}
                    >
                      {row.left}
                    </div>
                    <div
                      className={`px-6 py-6 text-base leading-7 text-black/80 ${
                        index < comparison.length - 1 ? "border-b border-black/8" : ""
                      }`}
                    >
                      {row.right}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="use-cases"
          className="relative mx-auto w-full max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="pointer-events-none absolute right-4 top-8 text-[4rem] font-semibold tracking-[-0.09em] text-black/[0.035] sm:text-[6.5rem]">
            CARE
          </div>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <SectionLabel>Use cases</SectionLabel>
              <h2 className="mt-6 max-w-[12ch] text-balance text-4xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-5xl">
                Built for teams whose work continues after they leave.
              </h2>
            </div>
            <p className="max-w-[30rem] text-lg leading-8 text-black/66">
              Every setting is different, but the need feels the same: stay
              present without creating more manual work.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {useCases.map((item, index) => (
              <article
                key={item.title}
                className={`lifted-shadow relative overflow-hidden rounded-[40px] border border-black/8 p-6 sm:p-8 ${
                  index === 1 || index === 2 ? "bg-[#FCFBFA]" : "bg-[#F8F2EE]"
                }`}
              >
                <div className="grid gap-6 sm:grid-cols-[160px_1fr] sm:items-center">
                  <div className="relative mx-auto sm:mx-0">
                    <div className="absolute inset-[-14px] rounded-full border orbital-stroke" />
                    <div className="h-40 w-40 overflow-hidden rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.58),transparent_26%),linear-gradient(180deg,#DFC5B5_0%,#B67E66_100%)] p-3">
                      <div className="flex h-full w-full items-end justify-center rounded-full bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.4),transparent_32%),linear-gradient(180deg,#C58E74_0%,#8A5746_100%)]">
                        <div className="h-[74%] w-[74%] rounded-t-full bg-[linear-gradient(180deg,#F5D6C3_0%,#E5B89F_100%)]" />
                      </div>
                    </div>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-[#141413] px-4 py-2 text-xs font-medium text-[#F3F0EE]">
                      {index === 0
                        ? "Recovery calls"
                        : index === 1
                          ? "Aftercare"
                          : index === 2
                            ? "Experience checks"
                            : "Post-job trust"}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-3xl font-semibold tracking-[-0.04em]">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-[28rem] text-base leading-7 text-black/68">
                      {item.copy}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="trust"
          className="mx-auto w-full max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="rounded-[40px] bg-[#141413] p-8 text-[#F3F0EE] sm:p-10">
              <SectionLabel>Human by design</SectionLabel>
              <h2 className="mt-6 max-w-[12ch] text-balance text-4xl font-semibold leading-[0.98] tracking-[-0.05em] text-[#F3F0EE] sm:text-5xl">
                AI can feel cold. This should not.
              </h2>
              <p className="mt-5 max-w-[30rem] text-lg leading-8 text-[#F3F0EE]/72">
                The assistant is designed to sound calm, brief, and helpful. It
                does not replace doctors, care teams, or service professionals.
                It makes sure the right human knows when someone needs help.
              </p>
            </div>

            <div className="grid gap-4">
              {[
                "Short calls, clear questions, and a tone that respects the person on the other end.",
                "No pretending to be a doctor, provider, or technician. The role stays simple and honest.",
                "When someone sounds worried, confused, or unwell, the conversation is passed back to a human team.",
              ].map((item, index) => (
                <div
                  key={item}
                  className="lifted-shadow rounded-[32px] border border-black/8 bg-[#FCFBFA] p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF0E8] text-sm font-semibold text-[#CF4500]">
                      0{index + 1}
                    </span>
                    <p className="text-base leading-7 text-black/72">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="lifted-shadow overflow-hidden rounded-[40px] border border-black/8 bg-[#FCFBFA]">
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
              <div>
                <SectionLabel>Sample follow-up</SectionLabel>
                <h2 className="mt-6 max-w-[12ch] text-balance text-4xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-5xl">
                  A call that sounds present, not robotic.
                </h2>
                <div className="mt-8 rounded-[32px] border border-[#F37338]/18 bg-[#FFF8F3] p-5 sm:p-6">
                  <p className="text-lg leading-8 text-black/80">
                    &ldquo;Hello, I&apos;m calling from City Care Hospital to
                    check how you&apos;re feeling after your recent visit. Is
                    this a good time for a quick check-in?&rdquo;
                  </p>
                </div>
              </div>

              <div className="rounded-[32px] bg-[#F8F2EE] p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-black/45">
                  Example questions
                </p>
                <div className="mt-5 space-y-3">
                  {[
                    "Are you feeling better, the same, or worse?",
                    "Were the instructions clear?",
                    "Is there anything you want our team to know?",
                  ].map((question, index) => (
                    <div
                      key={question}
                      className="rounded-[24px] border border-black/8 bg-[#FCFBFA] p-4"
                    >
                      <p className="text-xs uppercase tracking-[0.14em] text-[#CF4500]">
                        Prompt {index + 1}
                      </p>
                      <p className="mt-2 text-base leading-7 text-black/76">
                        {question}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="mx-auto w-full max-w-[1280px] px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pb-28"
        >
          <div className="lifted-shadow overflow-hidden rounded-[40px] border border-black/8 bg-[radial-gradient(circle_at_top_right,rgba(243,115,56,0.18),transparent_24%),#FCFBFA] px-6 py-10 sm:px-8 sm:py-12 lg:px-12">
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <SectionLabel>Final step</SectionLabel>
                <h2 className="mt-6 max-w-[11ch] text-balance text-4xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-5xl">
                  Turn silence after service into trust.
                </h2>
                <p className="mt-5 max-w-[35rem] text-lg leading-8 text-black/68">
                  Stay present after the visit, catch problems early, and build
                  stronger relationships.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <ButtonLink href="#top">Book a demo</ButtonLink>
                <ButtonLink href="#product" variant="secondary">
                  View product story
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>

        <footer className="bg-[#141413] text-[#F3F0EE]">
          <div className="mx-auto w-full max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
            <p className="max-w-[14ch] text-balance text-4xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-5xl">
              Good service is remembered. Great follow-up is felt.
            </p>

            <div className="mt-12 grid gap-10 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/42">
                  Brand
                </p>
                <p className="mt-4 text-xl font-semibold tracking-[-0.04em]">
                  CareLoop
                </p>
                <p className="mt-3 max-w-[16rem] text-sm leading-6 text-white/58">
                  Thoughtful follow-up for hospitals, clinics, and service
                  businesses.
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/42">
                  Explore
                </p>
                <div className="mt-4 flex flex-col gap-3 text-sm text-white/72">
                  <Link href="#product">Product</Link>
                  <Link href="#how-it-works">How it works</Link>
                  <Link href="#use-cases">Use cases</Link>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/42">
                  Trust
                </p>
                <div className="mt-4 flex flex-col gap-3 text-sm text-white/72">
                  <Link href="#trust">Human hand-off</Link>
                  <Link href="#contact">Book a demo</Link>
                  <Link href="#top">Back to top</Link>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/42">
                  Contact
                </p>
                <div className="mt-4 flex flex-col gap-3 text-sm text-white/72">
                  <a href="mailto:hello@careloop.ai">hello@careloop.ai</a>
                  <a href="tel:+10000000000">+1 (000) 000-0000</a>
                  <span>Available for pilots and demos</span>
                </div>
              </div>
            </div>

            <p className="mt-10 text-sm text-white/42">
              © 2026 CareLoop. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
