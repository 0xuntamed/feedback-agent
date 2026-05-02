import { buttonVariants } from "@/components/ui/button";
import { SectionLink } from "@/components/ui/section-link";

const navLinks = [
  { targetId: "product", label: "Product" },
  { targetId: "how", label: "How it works" },
  { targetId: "use-cases", label: "Use cases" },
  { targetId: "trust", label: "Trust" },
  { targetId: "contact", label: "Contact" },
];

const gapPoints = [
  {
    title: "People leave with questions",
    copy: "Instructions make sense in the room. Later, small doubts can feel bigger.",
  },
  {
    title: "Feedback comes after damage",
    copy: "Teams often hear the truth only after a complaint, a bad review, or a lost customer.",
  },
  {
    title: "Trust fades in silence",
    copy: "When no one checks in, even a good visit can feel unfinished.",
  },
];

const workflow = [
  {
    step: "01",
    title: "Visit ends",
    copy: "A patient, guest, or customer finishes their appointment or service.",
  },
  {
    step: "02",
    title: "Team adds context",
    copy: "Staff leave a short note so the follow-up feels relevant and personal.",
  },
  {
    step: "03",
    title: "FollowLoop calls",
    copy: "The assistant checks in using the person's preferred language.",
  },
  {
    step: "04",
    title: "Humans get the right cases",
    copy: "Important concerns are logged and sent back to your team.",
  },
];

const actions = [
  "Checks how they are doing",
  "Listens for concern or confusion",
  "Captures honest feedback",
  "Routes important cases",
];

const comparison = [
  {
    without: "People wonder who to call if something feels wrong.",
    with: "People receive a simple check-in and know someone is paying attention.",
  },
  {
    without: "Small problems become public complaints.",
    with: "Concerns are found early, while they are still easier to handle.",
  },
  {
    without: "Staff spend time chasing unclear updates.",
    with: "Teams see clean notes and step in only when it matters.",
  },
];

const useCases = [
  {
    label: "Care",
    title: "Hospitals and clinics",
    copy: "Check on recovery, spot confusion early, and help people feel remembered after they leave.",
  },
  {
    label: "Dental",
    title: "Dental practices",
    copy: "Follow up after treatment so pain, instructions, and anxiety do not sit unanswered.",
  },
  {
    label: "Aesthetic",
    title: "Med spas",
    copy: "Make aftercare feel personal and invite honest feedback while the experience is fresh.",
  },
  {
    label: "Service",
    title: "Home and service businesses",
    copy: "Check in after repairs, installs, or visits so customers know the job still matters.",
  },
];

const scriptQuestions = [
  "Are you feeling better, the same, or worse?",
  
  "Is there anything you want our team to know?",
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

function Eyebrow({
  children,
  tone = "light",
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <p
      className={cn(
        "text-xs font-semibold uppercase",
        tone === "dark" ? "text-[#E6D8C6]/70" : "text-[#8F513D]"
      )}
    >
      {children}
    </p>
  );
}

function SectionIntro({
  eyebrow,
  title,
  copy,
  center = false,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center")}>
      <Eyebrow tone={dark ? "dark" : "light"}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "mt-4 text-4xl font-semibold leading-tight sm:text-5xl",
          dark ? "text-[#FBF7EF]" : "text-[#171411]"
        )}
      >
        {title}
      </h2>
      {copy ? (
        <p
          className={cn(
            "mt-5 text-lg leading-8",
            dark ? "text-[#E6D8C6]/76" : "text-[#514840]/78"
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
    <div className="mx-auto mt-14 max-w-6xl rounded-[36px] border border-[#171411]/10 bg-[#FBF7EF] shadow-[0_32px_90px_rgba(28,23,19,0.16)]">
      <div className="grid gap-0 lg:grid-cols-[0.95fr_1.2fr_0.85fr]">
        <div className="border-b border-[#171411]/10 p-6 lg:border-b-0 lg:border-r">
          <p className="text-xs font-semibold uppercase text-[#8F513D]">
            Call opening
          </p>
          <p className="mt-5 text-2xl font-semibold leading-snug text-[#171411]">
            &quot;Hi, I&apos;m calling from City Care to check how you&apos;re doing
            after your visit.&quot;
          </p>
          <div className="mt-8 h-px bg-[#171411]/10" />
          <p className="mt-5 text-sm leading-6 text-[#514840]/72">
            Preferred language: Arabic. Tone: short, calm, helpful.
          </p>
        </div>

        <div className="border-b border-[#171411]/10 p-6 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase text-[#6C7565]">
                Follow-up summary
              </p>
              <p className="mt-2 text-2xl font-semibold text-[#171411]">
                Feeling better, one concern
              </p>
            </div>
            <span className="rounded-full bg-[#E1E8D9] px-4 py-2 text-xs font-semibold text-[#56634E]">
              Review
            </span>
          </div>

          <div className="mt-8 space-y-5">
            {[
              ["Feeling", "Better than yesterday"],
              ["Question", "Unsure about evening medication"],
              ["Request", "Would like a quick call back"],
            ].map(([label, value]) => (
              <div key={label} className="grid grid-cols-[110px_1fr] gap-4 border-t border-[#171411]/10 pt-5">
                <span className="text-sm text-[#514840]/62">{label}</span>
                <span className="text-sm font-semibold text-[#171411]">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#211D19] p-6 text-[#FBF7EF] lg:rounded-r-[36px]">
          <p className="text-xs font-semibold uppercase text-[#E6D8C6]/60">
            Routed to human
          </p>
          <p className="mt-5 text-3xl font-semibold leading-tight">Care team</p>
          <p className="mt-4 text-sm leading-6 text-[#E6D8C6]/72">
            A human gets the concern, the summary, and the suggested next step.
          </p>
          <div className="mt-8 rounded-[24px] border border-[#FBF7EF]/12 p-4">
            <p className="text-sm font-semibold">Next step</p>
            <p className="mt-2 text-sm leading-6 text-[#E6D8C6]/72">
              Call back within one business day.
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
          "absolute inset-3 overflow-hidden rounded-full shadow-[0_22px_50px_rgba(28,23,19,0.16)]",
          colors[index]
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
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-[#171411]/10 bg-[#FBF7EF]/90 px-3 py-3 shadow-[0_18px_50px_rgba(28,23,19,0.12)] backdrop-blur-xl">
          <SectionLink
            targetId="top"
            className="flex items-center gap-3 rounded-full px-2"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#171411] text-sm font-semibold text-[#FBF7EF]">
              FL
            </span>
            <span className="font-semibold">FollowLoop</span>
          </SectionLink>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 text-sm text-[#514840]/78 lg:flex">
            {navLinks.map((link) => (
              <SectionLink
                key={link.targetId}
                targetId={link.targetId}
                className="transition hover:text-[#171411]"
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

      <section id="top" className="relative isolate overflow-hidden px-4 pb-20 pt-32">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#F2ECE3_0%,#E8DED3_100%)]" />
        <div className="absolute inset-x-0 top-0 -z-10 h-[420px] bg-[linear-gradient(90deg,rgba(154,92,67,0.10),rgba(112,121,102,0.08),rgba(102,121,132,0.08))]" />
        <div className="absolute left-1/2 top-24 -z-10 h-[580px] w-[580px] -translate-x-1/2 rounded-full border border-[#9C614A]/14" />
        <div className="absolute left-1/2 top-40 -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full border border-[#9C614A]/16" />

        <div className="mx-auto max-w-6xl text-center">
          <Eyebrow>Post-visit trust for care and service teams</Eyebrow>
          <h1 className="mx-auto mt-6 max-w-5xl text-5xl font-semibold leading-none sm:text-7xl lg:text-8xl">
            The Follow-Up Gap
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-xl leading-8 text-[#514840]/82">
            FollowLoop helps hospitals, clinics, and service businesses check in after a visit, hear honest feedback, spot concerns early, and send the right cases back to a human team.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink targetId="how" className="w-full max-w-xs sm:w-auto">
              See how it works
            </ButtonLink>
            <ButtonLink targetId="use-cases" variant="secondary" className="w-full max-w-xs sm:w-auto">
              Explore use cases
            </ButtonLink>
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-6 text-[#514840]/66">
            Built for teams that want people to feel cared for after they walk out, hang up, or close the door.
          </p>
        </div>

        <ProductConsole />
      </section>

      <section id="product" className="border-y border-[#171411]/10 bg-[#FBF7EF] px-4 py-24">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionIntro
            eyebrow="The problem"
            title="Good service often goes quiet too soon."
            copy="The visit ends, but questions and feelings keep moving. The Follow-Up Gap is the quiet space where small concerns become bigger problems."
          />

          <div className="space-y-5">
            {gapPoints.map((item, index) => (
              <article
                key={item.title}
                className={cn(
                  "rounded-[32px] border p-7 shadow-[0_18px_42px_rgba(28,23,19,0.07)]",
                  index === 1
                    ? "border-[#171411]/10 bg-[#211D19] text-[#FBF7EF]"
                    : "border-[#171411]/10 bg-[#F2ECE3]"
                )}
              >
                <p className={cn("text-sm font-semibold", index === 1 ? "text-[#D8B69F]" : "text-[#8F513D]")}>
                  0{index + 1}
                </p>
                <h3 className="mt-4 text-2xl font-semibold">{item.title}</h3>
                <p className={cn("mt-3 leading-7", index === 1 ? "text-[#E6D8C6]/76" : "text-[#514840]/76")}>
                  {item.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <SectionIntro
            eyebrow="How it works"
            title="A calm path from visit to follow-up."
            copy="The flow is simple enough for busy teams and respectful enough for the people receiving the call."
            center
          />

          <div className="mt-16 grid gap-4 lg:grid-cols-4">
            {workflow.map((item) => (
              <article key={item.step} className="rounded-[30px] border border-[#171411]/10 bg-[#FBF7EF] p-6 shadow-[0_18px_42px_rgba(28,23,19,0.07)]">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#E8DED3] text-sm font-semibold text-[#8F513D]">
                  {item.step}
                </span>
                <h3 className="mt-8 text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-[#514840]/74">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#E8DED3] px-4 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionIntro
              eyebrow="What the assistant does"
              title="It checks in, listens, captures, and routes."
              copy="The assistant is not trying to be the team. It helps the team know what happened after the visit and where a human should step in."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              {actions.map((action) => (
                <span key={action} className="rounded-full border border-[#171411]/10 bg-[#FBF7EF] px-5 py-3 text-sm font-semibold text-[#514840]">
                  {action}
                </span>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[32px] border border-[#171411]/10 bg-[#FBF7EF] shadow-[0_22px_60px_rgba(28,23,19,0.12)]">
            <div className="grid grid-cols-2 border-b border-[#171411]/10 text-sm font-semibold">
              <div className="border-r border-[#171411]/10 px-5 py-5 text-[#6E635A]">Without follow-up</div>
              <div className="px-5 py-5 text-[#8F513D]">With FollowLoop</div>
            </div>
            {comparison.map((row) => (
              <div key={row.without} className="grid grid-cols-2 border-b border-[#171411]/10 last:border-b-0">
                <p className="border-r border-[#171411]/10 px-5 py-6 leading-7 text-[#514840]/65">{row.without}</p>
                <p className="px-5 py-6 leading-7 text-[#171411]">{row.with}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="use-cases" className="px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <SectionIntro
            eyebrow="Use cases"
            title="Made for service moments that deserve a second touch."
            copy="Every business has a different visit. The need is the same: help people feel heard after it ends."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {useCases.map((item, index) => (
              <article key={item.title} className="rounded-[34px] border border-[#171411]/10 bg-[#FBF7EF] p-7 shadow-[0_18px_46px_rgba(28,23,19,0.08)]">
                <div className="grid gap-7 sm:grid-cols-[150px_1fr] sm:items-center">
                  <PersonShape label={item.label} index={index} />
                  <div>
                    <h3 className="text-3xl font-semibold">{item.title}</h3>
                    <p className="mt-4 leading-7 text-[#514840]/76">{item.copy}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="trust" className="bg-[#211D19] px-4 py-24 text-[#FBF7EF]">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <SectionIntro
            eyebrow="Trust and human touch"
            title="AI should make follow-up feel warmer, not colder."
            copy="The assistant is designed to sound calm, short, and helpful. It does not replace doctors or service teams. When someone needs support, the hand-off goes back to a human."
            dark
          />
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {[
              "Short calls with clear questions.",
              "Plain language that respects the person.",
              "Human hand-off when something matters.",
            ].map((item, index) => (
              <div key={item} className="rounded-[28px] border border-[#FBF7EF]/10 bg-[#2C2722] p-6">
                <p className="text-sm font-semibold text-[#D8B69F]">0{index + 1}</p>
                <p className="mt-4 leading-7 text-[#E6D8C6]/78">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FBF7EF] px-4 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionIntro
            eyebrow="Sample follow-up"
            title="A call that feels simple and respectful."
            copy="The script opens gently, asks a few useful questions, and gives the person room to say what they need."
          />

          <div className="rounded-[34px] border border-[#171411]/10 bg-[#F2ECE3] p-6 shadow-[0_22px_58px_rgba(28,23,19,0.1)]">
            <p className="rounded-[26px] bg-[#211D19] p-6 text-xl leading-8 text-[#FBF7EF]">
              &quot;Hello, I&apos;m calling from City Care Hospital to check how you&apos;re feeling after your recent visit. Is this a good time for a quick check-in?&quot;
            </p>
            <div className="mt-5 space-y-3">
              {scriptQuestions.map((question) => (
                <p key={question} className="rounded-[22px] border border-[#171411]/10 bg-[#FBF7EF] px-5 py-4 leading-7 text-[#514840]">
                  {question}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="px-4 py-24">
        <div className="mx-auto max-w-6xl rounded-[40px] bg-[#A8735E] px-7 py-12 shadow-[0_26px_70px_rgba(79,50,40,0.18)] sm:px-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <Eyebrow>Ready after the visit</Eyebrow>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-[#171411] sm:text-6xl">
                Turn silence after service into trust.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#2E231D]/78">
                Stay present after the visit, catch problems early, and build stronger relationships.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="mailto:hello@followloop.ai">Book a demo</ButtonLink>
              <ButtonLink targetId="product" variant="secondary">
                View product story
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#171411] px-4 py-16 text-[#FBF7EF]">
        <div className="mx-auto max-w-6xl">
          <p className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
            Good service is remembered. Great follow-up is felt.
          </p>
          <div className="mt-12 grid gap-10 border-t border-[#FBF7EF]/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-sm font-semibold uppercase text-[#E6D8C6]/50">FollowLoop</p>
              <p className="mt-4 leading-7 text-[#E6D8C6]/70">
                AI follow-up for hospitals, clinics, and service businesses.
              </p>
            </div>
            {[
              ["Product", "Product", "How it works", "Use cases"],
              ["Trust", "Human hand-off", "Sample script", "Book a demo"],
              ["Contact", "hello@followloop.ai", "Available for pilots", "Portfolio concept"],
            ].map(([heading, first, second, third]) => (
              <div key={heading}>
                <p className="text-sm font-semibold uppercase text-[#E6D8C6]/50">{heading}</p>
                <div className="mt-4 flex flex-col gap-3 text-[#E6D8C6]/74">
                  <span>{first}</span>
                  <span>{second}</span>
                  <span>{third}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-[#E6D8C6]/48">
            &copy; 2026 FollowLoop. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
