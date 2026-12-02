import Image from "next/image";
import { HeroMotion } from "@/components/motion/HeroMotion";
import { CtaButton } from "@/components/ui/CtaButton";
import { LogoMark } from "@/components/ui/LogoMark";
import type { Masterclass } from "@/data/masterclass";
import { formatDateIST, formatTimeIST, formatTimeRangeIST } from "@/lib/datetime";

/**
 * Fold 1: masterclass hero. Centered layout:
 *
 *   title (with MASTERCLASS pill) → description → CTA
 *   speaker portrait in the tip of the red sky, with two wing cards behind:
 *   speaker name (left), companies (right),
 *   and a Date / Time / Format / Duration row.
 *
 * The title, date, time and CTA all sit in the first screen on mobile.
 */
export function Hero({ masterclass: mc }: { masterclass: Masterclass }) {
  return (
    <section aria-labelledby="masterclass-title" className="bg-paper">
      {/* Full-width frame that clips the sky */}
      <div className="relative isolate overflow-hidden">
        <HeroMotion>
          <div className="mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-12 lg:pt-20">
            <Intro mc={mc} />
            <Stage mc={mc} />
          </div>
        </HeroMotion>
      </div>
    </section>
  );
}

function Intro({ mc }: { mc: Masterclass }) {
  return (
    <div data-anim="intro" className="flex flex-col items-center text-center">
      <BigTitle mc={mc} />

      <p data-anim="fade-up" className="mt-8 max-w-2xl text-[15px] leading-relaxed text-white/85 sm:mt-10 sm:text-base">
        {mc.shortDescription}
      </p>

      {mc.highlights && mc.highlights.length > 0 && (
        <ul data-anim="fade-up" className="mt-6 flex flex-wrap justify-center gap-2">
          {mc.highlights.map((h) => (
            <li
              key={h}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs font-medium text-white ring-1 ring-inset ring-white/25 backdrop-blur-md sm:gap-2 sm:px-3 sm:py-2 sm:text-[13px]"
            >
              <CheckIcon />
              {h}
            </li>
          ))}
        </ul>
      )}

      {/* CTA row: button + registration deadline */}
      <div
        id="register"
        data-anim="fade-up"
        className="mt-9 flex w-full scroll-mt-24 flex-col items-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
      >
        <CtaButton
          id="hero-cta"
          href="#register"
          variant="light"
          size="lg"
          shine
          fullWidth
          className="sm:w-auto sm:min-w-[240px]"
          data-track="cta_click_hero"
        >
          Register now
        </CtaButton>
        <span className="inline-flex h-14 items-center gap-3 bg-white/15 px-4 text-left text-white ring-1 ring-inset ring-white/25 backdrop-blur-md">
          <ClockIcon />
          <span className="leading-tight">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-white/75">
              Registrations close
            </span>
            <span className="block text-sm font-semibold">
              {formatDateIST(mc.registrationCloseAt)}, {formatTimeIST(mc.registrationCloseAt)} IST
            </span>
          </span>
        </span>
      </div>

      <p data-anim="fade-up" className="mt-4 text-[13px] text-white/80">
        This free masterclass is hosted on <span className="font-semibold text-white">uGSOT Catalyst</span>. Sign up
        to access the session.
      </p>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className="size-4 text-white">
      <circle cx="8" cy="8" r="7" fill="currentColor" opacity="0.2" />
      <path d="m5 8.2 2 2 4-4.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Big stacked title:
 *   👋 How WhatsApp
 *   Was Built ✨
 *   [ MASTERCLASS ]
 */
function BigTitle({ mc }: { mc: Masterclass }) {
  const [line1, line2] = mc.titleLines ?? [mc.title, ""];
  const lineClass =
    "block font-display font-semibold leading-[1] tracking-[-0.045em] text-white text-[clamp(1.85rem,9vw,2.75rem)] sm:text-6xl lg:text-[72px]";
  // Each line rises out of this mask; the padding keeps emoji and descenders from clipping.
  const mask = "block overflow-hidden px-[0.1em] py-[0.12em] -my-[0.12em]";

  return (
    <h1 id="masterclass-title" className="flex flex-col items-center">
      <span className={mask}>
        <span data-anim="title-line" className={lineClass}>
          {mc.titleEmoji && (
            <span aria-hidden className="mr-2 inline-block origin-bottom-right -rotate-12 sm:mr-3">
              {mc.titleEmoji}
            </span>
          )}
          {line1}
        </span>
      </span>

      {line2 && (
        <span className={`mt-1 sm:mt-2 ${mask}`}>
          <span data-anim="title-line" className={lineClass}>
            {line2}
            <Squiggle />
          </span>
        </span>
      )}

      <span className="mt-4 sm:mt-6">
        <span data-anim="pill" className="inline-block rounded-[18px] bg-white px-5 pb-2 pt-1 font-display text-[clamp(1.85rem,9vw,2.75rem)] font-semibold uppercase leading-[1.05] tracking-[-0.02em] text-brand sm:rounded-3xl sm:px-8 sm:pb-3 sm:text-6xl lg:text-[72px]">
          Masterclass
        </span>
      </span>
    </h1>
  );
}

/** Hand-drawn swirl after the second title line. */
function Squiggle() {
  return (
    <svg
      viewBox="0 0 48 32"
      fill="none"
      aria-hidden
      data-anim="squiggle"
      className="ml-2 inline-block h-[0.55em] w-auto -translate-y-[0.1em] align-middle text-[#ffc2c5] sm:ml-3"
    >
      <path
        d="M3 22c6-1 10-6 9-11-1-4-6-4-7 0-1 6 6 11 13 11 9 0 14-7 13-13-1-4-6-5-7-1-2 7 6 14 21 13"
        pathLength={1}
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Portrait + wing cards -------------------------------------------- */

/**
 * The speaker portrait sits in the tip of the sky's V. Behind it, two cards
 * spread out like wings (speaker on the left, their companies on the
 * right), with a single strip of session facts underneath.
 *
 * Desktop: the cards start at the portrait's centre line, so the circle
 * overlaps their inner edges; content is bottom-aligned to clear it.
 * Mobile: portrait, then the cards and facts stacked below.
 */
function Stage({ mc }: { mc: Masterclass }) {
  const { speaker } = mc;
  const durationHrs = (Date.parse(mc.endAt) - Date.parse(mc.startAt)) / 3_600_000;
  const duration = Number.isInteger(durationHrs) ? `${durationHrs}` : durationHrs.toFixed(1);

  const facts = [
    { icon: <CalendarIcon />, label: "Date", value: formatDateIST(mc.startAt) },
    { icon: <ClockIcon />, label: "Time (IST)", value: formatTimeRangeIST(mc.startAt, mc.endAt) },
    { icon: <FormatIcon />, label: "Format", value: mc.format === "Online" ? "Live online" : "In person" },
    { icon: <TimerIcon />, label: "Duration", value: `${duration} hr${durationHrs === 1 ? "" : "s"}` },
  ];

  const wing =
    "relative flex flex-col items-center justify-end rounded-lg bg-white p-6 text-center ring-1 ring-ink/[0.08] sm:p-7 lg:min-h-[270px]";

  return (
    <div className="relative mt-14 sm:mt-16">
      <Sky />
      <Portrait mc={mc} />

      <div data-anim="wings" className="relative mt-6 grid gap-3 lg:-mt-[170px] lg:grid-cols-2 lg:gap-4">
        {/* Left wing: the speaker */}
        <div data-anim="wing-left" className={`${wing} lg:items-start lg:pr-[130px] lg:text-left`}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">Your speaker</p>
          <p className="mt-2 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-ink lg:text-[44px]">
            {speaker.name}
          </p>
          <p className="mt-2 text-base text-ink/60">
            {speaker.designation}
            {speaker.organisation && (
              <>
                {" "}
                at <span className="font-semibold text-ink">{speaker.organisation}</span>
              </>
            )}
          </p>
        </div>

        {/* Right wing: where the speaker has worked */}
        {speaker.companyLogos && speaker.companyLogos.length > 0 && (
          <div data-anim="wing-right" className={`${wing} lg:items-end lg:pl-[80px] lg:text-right`}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/45">Speaker&apos;s experience</p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 lg:justify-end">
              {speaker.companyLogos.map((logo) => (
                <span
                  key={logo.name}
                  data-anim="logo"
                  className="grid h-11 place-items-center rounded-lg bg-white px-3 ring-1 ring-ink/[0.1] sm:h-14 sm:px-5 lg:px-4"
                >
                  <LogoMark logo={logo} />
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Session facts */}
      <dl data-anim="facts" className="relative mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-ink/[0.08] ring-1 ring-ink/[0.08] lg:mt-4 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} data-anim="fact" className="flex items-center gap-3 bg-white px-4 py-3.5">
            <span className="hidden size-9 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand sm:grid">
              {f.icon}
            </span>
            <div className="min-w-0">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/45">{f.label}</dt>
              <dd className="mt-0.5 font-display text-sm font-semibold text-ink sm:text-[15px]">{f.value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Portrait({ mc }: { mc: Masterclass }) {
  const { speaker } = mc;
  return (
    <div data-anim="portrait" className="relative z-10 mx-auto size-[280px] sm:size-[340px]">
      {/* Ring: faint full track + brand arc */}
      <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="arc" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff6a70" />
            <stop offset="100%" stopColor="#e6161f" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="48.5" fill="none" stroke="rgb(10 10 11 / 0.07)" strokeWidth="0.4" />
        <g data-anim="arc-spin">
          <circle
            data-anim="arc"
            cx="50"
            cy="50"
            r="48.5"
            fill="none"
            stroke="url(#arc)"
            strokeWidth="1.3"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="30 70"
            transform="rotate(-80 50 50)"
          />
        </g>
      </svg>

      <div className="absolute inset-[16px] overflow-hidden rounded-full bg-paper shadow-[0_24px_60px_-20px_rgb(10_10_11/0.45)] ring-[6px] ring-white sm:inset-[20px]">
        <Image
          src={speaker.photo}
          alt={speaker.name}
          fill
          priority
          sizes="(min-width: 640px) 300px, 250px"
          unoptimized
          className="object-cover"
        />
      </div>
    </div>
  );
}

/**
 * The hero "sky": a deep maroon → Catalyst red → soft pink gradient with
 * white clouds, ending in a V whose tip lands on the portrait centre.
 *
 * It lives inside Stage so its bottom can be pinned to the portrait centre;
 * it extends upwards past the section top and is clipped by the inset frame.
 * Gradient stops are measured from the bottom so the colours line up the
 * same way regardless of how tall the intro is.
 */
function Sky() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-[calc(100%-140px)] left-1/2 -z-10 h-[2400px] w-[100vw] -translate-x-1/2 sm:bottom-[calc(100%-170px)]"
      style={{
        clipPath:
          "polygon(0 0, 100% 0, 100% calc(100% - min(220px, 18vw)), 50% 100%, 0 calc(100% - min(220px, 18vw)))",
        backgroundImage:
          "linear-gradient(to top, #ffe4e5 0px, #ff8f95 90px, #ee3a43 230px, #c8121b 430px, #7a0a10 720px, #2b0507 1020px)",
      }}
    >
      {/* Clouds */}
      {/* Mobile: small clouds tucked into the V corners only, away from the text */}
      <div data-anim="cloud" className="absolute -left-24 bottom-[40px] h-[140px] w-[220px] rounded-full bg-white/60 blur-[50px] sm:hidden" />
      <div data-anim="cloud" className="absolute -right-24 bottom-[40px] h-[140px] w-[220px] rounded-full bg-white/60 blur-[50px] sm:hidden" />
      {/* Tablet and up */}
      <div data-anim="cloud" className="absolute -left-48 bottom-[20px] hidden h-[300px] w-[520px] rounded-full bg-white/80 blur-[70px] sm:block" />
      <div data-anim="cloud" className="absolute -left-24 bottom-[200px] hidden h-[150px] w-[300px] rounded-full bg-white/35 blur-[60px] sm:block" />
      <div data-anim="cloud" className="absolute -right-52 bottom-[40px] hidden h-[320px] w-[560px] rounded-full bg-white/80 blur-[70px] sm:block" />
      <div data-anim="cloud" className="absolute -right-20 bottom-[260px] hidden h-[170px] w-[280px] rounded-full bg-white/30 blur-[60px] sm:block" />
      <div data-anim="cloud" className="absolute right-[10%] bottom-[760px] h-[140px] w-[360px] rounded-full bg-white/10 blur-[50px]" />
      <div data-anim="cloud" className="absolute left-[6%] bottom-[880px] h-[120px] w-[300px] rounded-full bg-white/[0.07] blur-[50px]" />
    </div>
  );
}


/* Icons ------------------------------------------------------------ */

const iconProps = {
  viewBox: "0 0 20 20",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  className: "size-[18px]",
  "aria-hidden": true,
} as const;

function CalendarIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="4.5" width="14" height="12.5" rx="1.5" />
      <path d="M3 8.5h14M7 2.5v4M13 2.5v4" strokeLinecap="round" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="10" cy="10" r="7.25" />
      <path d="M10 6v4.25l2.75 1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FormatIcon() {
  return (
    <svg {...iconProps}>
      <rect x="2.5" y="5" width="10.5" height="10" rx="1.5" />
      <path d="m13 8.5 4.5-2.5v8L13 11.5" strokeLinejoin="round" />
    </svg>
  );
}


function TimerIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="10" cy="11" r="6.5" />
      <path d="M10 8v3.25M8 2.5h4" strokeLinecap="round" />
    </svg>
  );
}
