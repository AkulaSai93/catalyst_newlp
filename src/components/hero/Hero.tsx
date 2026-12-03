import Image from "next/image";
import type { ReactNode } from "react";
import { RegistrationForm } from "@/components/hero/RegistrationForm";
import { HeroMotion } from "@/components/motion/HeroMotion";
import type { Masterclass } from "@/data/masterclass";
import { formatDateIST, formatTimeRangeIST } from "@/lib/datetime";

/**
 * Fold 1: everything about the masterclass on the first screen.
 *
 * Desktop: full-bleed artwork behind a two-column grid —
 *          [ badge, title, description, note, session facts ]  [ form ]
 * Mobile:  artwork band → badge, title, description, note → facts → form.
 *          Spacing and type are tuned so the top of the form shows on the
 *          first screen.
 *
 * The details column uses `display: contents` on mobile so its two parts
 * can sit either side of the form.
 */

/**
 * Fixed copy shown under every masterclass, whatever the CMS publishes.
 * Deliberately not part of the CMS model in `@/data/masterclass`.
 */
const PERMANENT_HERO_NOTE =
  "This masterclass is part of the uGSOT Catalyst programme. Sign up for Catalyst to register and access the session for free.";

const HERO_ART = "/hero/hero-bg.jpg";

export function Hero({ masterclass: mc }: { masterclass: Masterclass }) {
  return (
    <section aria-labelledby="masterclass-title" className="bg-paper">
      <div className="relative isolate overflow-hidden bg-ink">
        {/* Desktop: artwork fills the hero, under two neutral scrims — a flat
            dim, and a gradient over the left column where the headline sits. */}
        <HeroArt className="hidden lg:block" />
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-ink/30 lg:block" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_right,rgba(10,10,11,0.95)_0%,rgba(10,10,11,0.92)_32%,rgba(10,10,11,0.55)_48%,rgba(10,10,11,0)_62%)] lg:block"
        />

        {/* Mobile: artwork is its own full-width band above the copy. */}
        <div className="relative aspect-[16/9] w-full lg:hidden">
          <HeroArt />
        </div>

        <HeroMotion>
          <div className="relative z-10 mx-auto grid max-w-7xl gap-5 px-3 pb-14 pt-1 sm:px-6 sm:pt-3 lg:grid-cols-[1fr_minmax(0,440px)] lg:min-h-[calc(100svh-3.5rem)] lg:content-center lg:items-center lg:gap-20 lg:px-8 lg:py-14">
            {/* Right: registration */}
            <div id="register" data-anim="fade-up" className="order-3 w-full scroll-mt-24 lg:order-2">
              <RegistrationForm slug={mc.slug} closesAt={mc.registrationCloseAt} />
            </div>

            {/* Left: masterclass details */}
            <div data-anim="intro" className="contents text-white lg:order-1 lg:flex lg:flex-col">
              <Intro mc={mc} className="order-1 text-center lg:text-left" />
              <SessionInfo mc={mc} className="order-2 lg:mt-8" />
            </div>
          </div>
        </HeroMotion>
      </div>
    </section>
  );
}

/**
 * Decorative background artwork. Served as-is (`unoptimized`): it is already
 * a sized JPEG, and the dev image optimiser stalls on it.
 */
function HeroArt({ className = "" }: { className?: string }) {
  return (
    <Image
      src={HERO_ART}
      alt=""
      aria-hidden
      fill
      priority
      unoptimized
      sizes="100vw"
      className={`pointer-events-none select-none object-cover object-center ${className}`}
    />
  );
}

/* Details column --------------------------------------------------- */

function Intro({ mc, className = "" }: { mc: Masterclass; className?: string }) {
  return (
    <div className={className}>
      <p
        data-anim="pill"
        className="inline-flex items-center gap-2.5 rounded-[6px] bg-brand px-5 py-2.5 shadow-[0_12px_32px_-8px_rgb(230_22_31/0.65)] ring-1 ring-inset ring-white/25 sm:px-6 sm:py-3"
      >
        <span className="relative flex size-2.5" aria-hidden>
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-white/70" />
          <span className="relative inline-flex size-2.5 rounded-full bg-white" />
        </span>
        <span className="font-display text-[14px] font-bold uppercase leading-none tracking-[0.18em] text-white sm:text-[16px]">
          Masterclass
        </span>
      </p>

      <BigTitle mc={mc} />

      {/* CMS-driven description for the active masterclass. */}
      <p data-anim="fade-up" className="mx-auto mt-4 max-w-xl text-[clamp(12.5px,3.6vw,15px)] leading-relaxed text-white/85 sm:text-base lg:mx-0 lg:mt-6">
        {mc.shortDescription}
      </p>

      {/* Permanent copy: always shown, whatever the CMS masterclass is. */}
      <p
        data-anim="fade-up"
        className="mx-auto mt-3 max-w-xl text-[clamp(11px,3.2vw,13.5px)] font-semibold italic leading-relaxed tracking-[-0.01em] text-brand sm:text-sm sm:tracking-normal lg:mx-0 lg:mt-4 lg:border-l-2 lg:border-brand lg:pl-3"
      >
        {PERMANENT_HERO_NOTE}
      </p>
    </div>
  );
}

/** CMS title on a single line, rising out of a mask (HeroMotion). */
function BigTitle({ mc }: { mc: Masterclass }) {
  return (
    <h1 id="masterclass-title" className="mt-4 lg:mt-5">
      <span className="block overflow-hidden py-[0.1em] -my-[0.1em]">
        <span
          data-anim="title-line"
          className="block whitespace-nowrap font-display font-semibold leading-[1.05] tracking-[-0.04em] text-white text-[clamp(1.45rem,6.4vw,2.4rem)] lg:text-[clamp(2.1rem,3.7vw,3.25rem)]"
        >
          {mc.title}
        </span>
      </span>
    </h1>
  );
}

/**
 * Date / time / format. The speaker has their own section below the hero.
 * Mobile: one row of three compact columns, above the form.
 * Desktop: icon + text items under a hairline.
 */
function SessionInfo({ mc, className = "" }: { mc: Masterclass; className?: string }) {
  return (
    <div data-anim="fade-up" className={className}>
      <dl className="grid grid-cols-3 lg:flex lg:w-fit lg:max-w-full lg:flex-wrap lg:gap-x-8 lg:gap-y-4 lg:border-t lg:border-white/15 lg:pt-6">
        <Fact
          icon={<CalendarIcon />}
          label="Date"
          value={formatDateIST(mc.startAt)}
          shortValue={formatDateIST(mc.startAt).replace(/,? \d{4}$/, "")}
        />
        <Fact icon={<ClockIcon />} label="Time (IST)" value={formatTimeRangeIST(mc.startAt, mc.endAt)} />
        <Fact icon={<FormatIcon />} label="Format" value={mc.format === "Online" ? "Live online" : "In person"} />
      </dl>
    </div>
  );
}

function Fact({
  icon,
  label,
  value,
  shortValue,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  /** Shorter text for small screens. */
  shortValue?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2 px-2 text-center lg:flex-row lg:gap-3 lg:px-0 lg:text-left">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/10 text-white ring-1 ring-inset ring-white/20 lg:size-10">
        {icon}
      </span>
      <div>
        <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60">{label}</dt>
        <dd className="whitespace-nowrap font-display text-[13px] font-semibold text-white sm:text-[15px]">
          {shortValue ? (
            <>
              <span className="sm:hidden">{shortValue}</span>
              <span className="hidden sm:inline">{value}</span>
            </>
          ) : (
            value
          )}
        </dd>
      </div>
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
