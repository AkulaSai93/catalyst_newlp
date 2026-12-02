"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Reusable scroll motion for content sections. Tag elements inside:
 *
 *   data-reveal          fade + rise in, batched so neighbours stagger
 *   data-reveal-mask     a line that rises out of its overflow-hidden parent
 *   data-reveal-line     a vertical line that draws down as you scroll
 *   data-reveal-pop      small items (icons, dots) that pop in
 *   data-count-to="350"  a number that counts up from 0 when it enters view
 *
 * Elements are only hidden once JS runs and motion is allowed, so the
 * content is always readable without it.
 */
export function RevealMotion({ children, className }: { children: ReactNode; className?: string }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(scope);

        // Masked heading lines
        q("[data-reveal-mask]").forEach((el) => {
          gsap.from(el, {
            yPercent: 110,
            rotate: 2,
            duration: 1.1,
            ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

        // Batched fade-ups
        const items = q("[data-reveal]");
        gsap.set(items, { y: 36, opacity: 0 });
        ScrollTrigger.batch(items, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power3.out", overwrite: true }),
        });

        // Pops (icons, numbers, dots)
        const pops = q("[data-reveal-pop]");
        gsap.set(pops, { scale: 0.4, opacity: 0 });
        ScrollTrigger.batch(pops, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { scale: 1, opacity: 1, duration: 0.6, stagger: 0.06, ease: "back.out(2)", overwrite: true }),
        });

        // Numbers that count up (server renders the final value; we animate from 0)
        q("[data-count-to]").forEach((el) => {
          const to = Number(el.getAttribute("data-count-to"));
          if (!Number.isFinite(to)) return;
          const counter = { v: 0 };
          el.textContent = "0";
          gsap.to(counter, {
            v: to,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = Math.round(counter.v).toLocaleString("en-IN");
            },
            // Start as soon as the number is on screen so "0" is never left showing
            scrollTrigger: { trigger: el, start: "top bottom", once: true },
          });
        });

        // Lines that draw with scroll
        q("[data-reveal-line]").forEach((el) => {
          gsap.fromTo(
            el,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              transformOrigin: "top center",
              scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 60%", scrub: 0.6 },
            },
          );
        });
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
