import type { ReactNode } from "react";
import { RegistrationForm } from "@/components/hero/RegistrationForm";
import { HeroMotion } from "@/components/motion/HeroMotion";
import type { Masterclass } from "@/data/masterclass";
import { formatDateIST, formatTimeIST, formatTimeRangeIST } from "@/lib/datetime";

/**
 * Fold 1: the first screen covers everything about the masterclass.
 *
 * Desktop: [ Organised as part of uGSOT Catalyst    [ registration form ]
 *             title + MASTERCLASS, description,
 *             date / time / format ]
 * Mobile:  title → session facts (one row) → form.
 *
 * The details column uses `display: contents` on mobile so its two parts
 * can sit either side of the form.
 */
export function Hero({ masterclass: mc }: { masterclass: Masterclass }) {
  const closesLabel = `Registrations close ${formatDateIST(mc.registrationCloseAt)}, ${formatTimeIST(mc.registrationCloseAt)} IST`;

  return (
    <section aria-labelledby="masterclass-title" className="bg-paper">
      <div className="relative isolate overflow-hidden rounded-b-[clamp(1.75rem,5vw,4rem)] bg-[#0a0a0b]">
        <HeroMotion>
          <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1fr_minmax(0,440px)] lg:min-h-[min(calc(100svh-3.5rem),760px)] lg:content-center lg:items-center lg:gap-20 lg:px-8 lg:py-14">
            {/* Right: registration */}
            <div id="register" data-anim="fade-up" className="order-3 w-full scroll-mt-24 lg:order-2">
              <RegistrationForm slug={mc.slug} closesLabel={closesLabel} />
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

/* Right column ------------------------------------------------------ */

function Intro({ mc, className = "" }: { mc: Masterclass; className?: string }) {
  return (
    <div className={className}>
      <p
        data-anim="fade-up"
        className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-1.5 text-[13px] text-white/85 ring-1 ring-inset ring-white/20"
      >
        <span className="size-1.5 rounded-full bg-[#ffc2c5]" aria-hidden />
        Organised as part of <span className="font-semibold text-white">uGSOT Catalyst</span>
      </p>

      <BigTitle mc={mc} />

      <p data-anim="fade-up" className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-white/85 sm:text-base lg:mx-0">
        {mc.shortDescription}
      </p>
    </div>
  );
}

/** Title lines rise out of a mask, then the MASTERCLASS pill pops (HeroMotion). */
function BigTitle({ mc }: { mc: Masterclass }) {
  const [line1, line2] = mc.titleLines ?? [mc.title, ""];
  const lineClass =
    "block font-display font-semibold leading-[1.02] tracking-[-0.04em] text-white text-[clamp(2.1rem,9vw,2.75rem)] sm:text-5xl lg:text-[56px]";
  const mask = "block overflow-hidden py-[0.1em] -my-[0.1em]";

  return (
    <h1 id="masterclass-title" className="mt-5 flex flex-col items-center lg:items-start">
      <span className={mask}>
        <span data-anim="title-line" className={lineClass}>
          {line1}
        </span>
      </span>
      {line2 && (
        <span className={`mt-1 ${mask}`}>
          <span data-anim="title-line" className={lineClass}>
            {line2}
            <Squiggle />
          </span>
        </span>
      )}
      <span className="mt-4">
        <span
          data-anim="pill"
          className="inline-block rounded-lg bg-white px-4 pb-1.5 pt-0.5 font-display text-[clamp(2.1rem,9vw,2.75rem)] font-semibold uppercase leading-[1.05] tracking-[-0.02em] text-brand sm:px-5 sm:text-5xl lg:text-[56px]"
        >
          Masterclass
        </span>
      </span>
    </h1>
  );
}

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
