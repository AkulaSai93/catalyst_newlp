"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Seconds left until `until`, ticking every second. `null` until mounted, so
 * server and client HTML match.
 */
function useSecondsLeft(until: string) {
  const end = Date.parse(until);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return now === null ? null : Math.max(0, Math.floor((end - now) / 1000));
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Registration countdown as a tab sitting on top of the CTA button, with
 * inverted curved corners that flare into the button (like a folder tab).
 * Colour follows the `--cta` CSS variable set by the parent, so the tab and
 * button change colour together on hover.
 */
export function TimerTab({ until }: { until: string }) {
  const left = useSecondsLeft(until);

  let label: ReactNode;
  if (left === 0) {
    label = "Registrations closed";
  } else {
    const d = left === null ? "--" : pad(Math.floor(left / 86400));
    const h = left === null ? "--" : pad(Math.floor((left % 86400) / 3600));
    const m = left === null ? "--" : pad(Math.floor((left % 3600) / 60));
    const s = left === null ? "--" : pad(left % 60);
    label = (
      <span className="flex flex-col items-center leading-none">
        <span className="text-[9px] tracking-[0.16em] text-white/65">Registrations close in</span>
        <span className="mt-1 text-[13px] tracking-[0.06em] tabular-nums">
          {d}d : {h}h : {m}m : {s}s
        </span>
      </span>
    );
  }

  const flare = "pointer-events-none absolute bottom-0 size-2.5";
  return (
    <div className="flex justify-center">
      <div
        role="timer"
        aria-live="off"
        className="relative rounded-t-[10px] bg-[var(--cta)] px-9 pb-1.5 pt-2 sm:px-14 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-200"
      >
        <span aria-hidden className={`${flare} -left-2.5 bg-[radial-gradient(circle_at_0_0,transparent_10px,var(--cta)_10.5px)]`} />
        <span aria-hidden className={`${flare} -right-2.5 bg-[radial-gradient(circle_at_100%_0,transparent_10px,var(--cta)_10.5px)]`} />
        {label}
      </div>
    </div>
  );
}
