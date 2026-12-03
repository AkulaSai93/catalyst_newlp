"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * All hero motion lives here. The hero markup stays a server component and
 * tags elements with `data-anim="…"`; this wrapper finds them and animates.
 *
 * Intro (on load):  title rises out of a mask → MASTERCLASS pill pops →
 *                   copy, session facts and the form fade up.
 * Scroll:           the intro column parallaxes up and fades as it leaves.
 *
 * Nothing runs when the visitor prefers reduced motion, and the CSS that
 * pre-hides intro elements is scoped to the same media query.
 */
export function HeroMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(scope);
        const one = (sel: string) => q(sel)[0] as Element | undefined;

        /* Intro timeline ------------------------------------------------ */
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.fromTo(
          q('[data-anim="title-line"]'),
          { yPercent: 115, rotate: 3, opacity: 0 },
          { yPercent: 0, rotate: 0, opacity: 1, duration: 1.15, stagger: 0.12 },
        )
          .fromTo(
            q('[data-anim="pill"]'),
            { scale: 0.55, rotate: -10, opacity: 0 },
            { scale: 1, rotate: 0, opacity: 1, duration: 1, ease: "back.out(1.7)" },
            "-=0.65",
          )
          .fromTo(
            q('[data-anim="fade-up"]'),
            { y: 28, opacity: 0, filter: "blur(6px)" },
            { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.9, stagger: 0.09 },
            "-=0.6",
          );

        /* Scroll -------------------------------------------------------- */
        const intro = one('[data-anim="intro"]');
        if (intro) {
          gsap.to(intro, {
            yPercent: -10,
            opacity: 0.35,
            ease: "none",
            scrollTrigger: { trigger: intro, start: "top top+=56", end: "bottom top", scrub: true },
          });
        }
      });
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
