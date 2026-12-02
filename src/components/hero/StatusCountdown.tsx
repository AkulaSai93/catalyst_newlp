"use client";

import { useEffect, useState } from "react";
import { getSessionStatus, type SessionStatus } from "@/lib/datetime";

type Props = { startAt: string; endAt: string; className?: string };

function splitDuration(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

const badgeStyles: Record<SessionStatus, { label: string; text: string; dot: string }> = {
  upcoming: { label: "Upcoming", text: "text-ink", dot: "bg-brand" },
  live: { label: "Live now", text: "text-brand", dot: "bg-brand animate-pulse-dot" },
  completed: { label: "Completed", text: "text-ink/50", dot: "bg-ink/30" },
};

/**
 * Floating status pill: Upcoming / Live / Completed plus a countdown (or
 * "started X min ago"), all derived from the session start/end time.
 * Rendered client-side only so server and client never disagree on "now".
 */
export function StatusCountdown({ startAt, endAt, className = "" }: Props) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const status = now === null ? "upcoming" : getSessionStatus(now, startAt, endAt);
  const badge = badgeStyles[status];
  const parts = now === null ? null : splitDuration(Date.parse(startAt) - now);

  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-3 pr-1.5 shadow-[0_10px_30px_-10px_rgb(10_10_11/0.25)] ring-1 ring-ink/[0.06] ${className}`}
    >
      <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] ${badge.text}`}>
        <span className={`size-1.5 rounded-full ${badge.dot}`} aria-hidden />
        {badge.label}
      </span>

      {status === "upcoming" && (
        <span
          role="timer"
          aria-label="Time until the masterclass starts"
          className="inline-flex items-baseline gap-1 rounded-full bg-ink px-2.5 py-1 font-display text-xs font-semibold tabular-nums text-white"
        >
          {(["days", "hours", "minutes", "seconds"] as const).map((k) => (
            <span key={k}>
              {parts ? pad(parts[k]) : "--"}
              <span className="text-[9px] font-medium text-white/50">{k[0]}</span>
            </span>
          ))}
        </span>
      )}

      {status === "live" && now !== null && (
        <span className="rounded-full bg-brand px-2.5 py-1 text-xs font-semibold text-white">
          Started {Math.max(1, Math.floor((now - Date.parse(startAt)) / 60000))} min ago
        </span>
      )}

      {status === "completed" && <span className="pr-1.5" />}
    </div>
  );
}
