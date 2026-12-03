"use client";

import { Fragment, useEffect, useState } from "react";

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
 * Registration countdown shown as its own standalone note *below* the CTA
 * button — a separate element, not attached to the button.
 */
export function RegistrationTimer({ until }: { until: string }) {
  const left = useSecondsLeft(until);

  if (left === 0) {
    return (
      <p role="timer" aria-live="off" className="mt-4 text-center font-display text-[13px] font-semibold text-ink/60">
        Registrations closed
      </p>
    );
  }

  const units: [string, string][] = [
    ["Days", left === null ? "--" : pad(Math.floor(left / 86400))],
    ["Hours", left === null ? "--" : pad(Math.floor((left % 86400) / 3600))],
    ["Mins", left === null ? "--" : pad(Math.floor((left % 3600) / 60))],
    ["Secs", left === null ? "--" : pad(left % 60)],
  ];

  return (
    <div role="timer" aria-live="off" className="mt-4 flex flex-col items-center gap-2">
      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink/45">Registrations close in</span>
      <div className="flex items-start gap-1.5">
        {units.map(([label, value], i) => (
          <Fragment key={label}>
            {i > 0 && <span className="pt-0.5 font-display text-[22px] font-light leading-none text-ink/20">:</span>}
            <span className="flex w-10 flex-col items-center gap-1">
              <span className="font-display text-[22px] font-semibold leading-none tabular-nums text-ink">{value}</span>
              <span className="text-[9px] font-medium uppercase tracking-[0.1em] text-ink/40">{label}</span>
            </span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
