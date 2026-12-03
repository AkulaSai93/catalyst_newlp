"use client";

import Image from "next/image";
import { useEffect, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import type { Project } from "@/data/projects";

const GAP = 18;
/** Continuous drift speed in pixels per second. */
const SPEED = 40;

/**
 * Project cards that slide continuously in an endless loop.
 *   - Arrows below nudge it one card back / forward (it keeps moving after).
 *   - Drag (mouse) or swipe (touch) to move it by hand.
 * Driven by a transform rather than native scrolling, so the page's smooth
 * scrolling can't interfere. Reduced-motion users get a still row they can
 * still move with the arrows or by dragging.
 */
export function ProjectCarousel({ projects, action }: { projects: Project[]; action?: ReactNode }) {
  const row = useRef<HTMLUListElement>(null);
  const offset = useRef(0); // px moved to the left
  const nudge = useRef<{ from: number; to: number; start: number } | null>(null);
  const drag = useRef<{ x: number; offset: number; id: number } | null>(null);

  // Wraps the offset into one set's width so the loop is seamless.
  const wrap = (value: number) => {
    const el = row.current;
    const setWidth = el ? el.scrollWidth / 2 : 0;
    if (!setWidth) return value;
    return ((value % setWidth) + setWidth) % setWidth;
  };

  const cardStep = () => {
    const card = row.current?.firstElementChild as HTMLElement | null;
    return card ? card.offsetWidth + GAP : 0;
  };

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (nudge.current) {
        const n = nudge.current;
        const t = Math.min(1, (now - n.start) / 600);
        const eased = 1 - Math.pow(1 - t, 3);
        offset.current = n.from + (n.to - n.from) * eased;
        if (t >= 1) {
          offset.current = wrap(offset.current);
          nudge.current = null;
        }
      } else if (!drag.current && !reduced && !document.hidden) {
        offset.current = wrap(offset.current + SPEED * dt);
      }

      if (row.current) row.current.style.transform = `translate3d(${-offset.current}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  function move(dir: 1 | -1) {
    const step = cardStep();
    if (!step) return;
    // Land on the next / previous card edge.
    let from = offset.current;
    const base = dir === 1 ? Math.floor(from / step) : Math.ceil(from / step);
    let to = (base + dir) * step;
    // Going back past the first card: shift into the duplicate set so the
    // tween never shows an empty gap.
    const setWidth = (row.current?.scrollWidth ?? 0) / 2;
    if (to < 0) {
      from += setWidth;
      to += setWidth;
    }
    nudge.current = { from, to, start: performance.now() };
  }

  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    nudge.current = null;
    drag.current = { x: e.clientX, offset: offset.current, id: e.pointerId };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    offset.current = wrap(d.offset - (e.clientX - d.x));
  }

  function endDrag(e: ReactPointerEvent<HTMLDivElement>) {
    if (drag.current?.id === e.pointerId) drag.current = null;
  }

  return (
    <div>
      <div
        className="cursor-grab touch-pan-y select-none overflow-hidden py-3 active:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,#000_32px,#000_calc(100%-32px),transparent)]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDragStart={(e) => e.preventDefault()}
      >
        <ul ref={row} className="flex w-max gap-[18px] will-change-transform">
          {[...projects, ...projects].map((project, i) => (
            <ProjectCard key={`${project.title}-${i}`} project={project} hidden={i >= projects.length} />
          ))}
        </ul>
      </div>

      {/* Below the cards: arrows ─── line ─── action (e.g. the CTA) */}
      <div className="mt-8 flex items-center justify-between gap-4 sm:gap-6 lg:mt-10">
        <div className="flex shrink-0 gap-2">
          <Arrow dir={-1} onClick={() => move(-1)} />
          <Arrow dir={1} onClick={() => move(1)} />
        </div>
        <span aria-hidden className="hidden h-px flex-1 bg-ink/15 sm:block" />
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}

function Arrow({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 1 ? "Next projects" : "Previous projects"}
      className="grid size-11 cursor-pointer place-items-center rounded-lg bg-white text-ink ring-1 ring-ink/10 transition duration-200 hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <svg viewBox="0 0 20 20" fill="none" aria-hidden className={`size-5 ${dir === -1 ? "rotate-180" : ""}`}>
        <path d="M4 10h12m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

/** One card. The duplicate set (for the seamless loop) is hidden from screen readers. */
function ProjectCard({ project, hidden }: { project: Project; hidden: boolean }) {
  return (
    <li aria-hidden={hidden || undefined} className="group flex w-[270px] shrink-0 flex-col gap-4 rounded-lg bg-white p-4 sm:w-[314px]">
      <div className="relative h-[150px] overflow-hidden rounded-md bg-white sm:h-[179px]">
        <Image
          src={project.image}
          alt={hidden ? "" : project.title}
          fill
          sizes="314px"
          unoptimized
          draggable={false}
          // Load up front: cards slide into view, so lazy loading would show blanks
          loading="eager"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div>
        <h4 className="line-clamp-2 text-[13px] font-medium leading-snug tracking-[-0.31px] text-ink">{project.title}</h4>
        <p className="mt-2 line-clamp-3 text-[11.5px] leading-snug text-ink/70">{project.description}</p>
      </div>
    </li>
  );
}
