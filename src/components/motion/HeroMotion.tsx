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
 * Intro (on load):  title lines rise out of a mask → MASTERCLASS pill pops →
 *                   swirl draws → copy, chips and CTA fade up → portrait
 *                   scales in and its red arc draws round.
 * Ambient:          clouds drift, arc slowly orbits, CTA shine sweeps.
 * Scroll:           intro parallaxes up; wing cards slide in from the sides;
 *                   logos and facts stagger in.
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
            q('[data-anim="squiggle"] path'),
            { strokeDasharray: 1, strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" },
            "-=0.7",
          )
          .fromTo(
            q('[data-anim="fade-up"]'),
            { y: 28, opacity: 0, filter: "blur(6px)" },
            { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.9, stagger: 0.09 },
            "-=0.6",
          )
          .fromTo(
            q('[data-anim="portrait"]'),
            { y: 60, scale: 0.86, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, duration: 1.3, ease: "expo.out" },
            "-=0.55",
          )
          .fromTo(
            q('[data-anim="arc"]'),
            { strokeDasharray: "0 100" },
            { strokeDasharray: "30 70", duration: 1.4, ease: "power3.inOut" },
            "-=1",
          );

        /* Ambient ------------------------------------------------------- */
        q('[data-anim="cloud"]').forEach((el, i) => {
          gsap.to(el, {
            xPercent: i % 2 ? -10 : 10,
            yPercent: i % 2 ? 8 : -8,
            duration: 7 + i * 1.3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });

        const arcSpin = one('[data-anim="arc-spin"]');
        if (arcSpin) {
          gsap.to(arcSpin, { rotation: 360, svgOrigin: "50 50", duration: 28, repeat: -1, ease: "none", delay: 2.4 });
        }

        const shine = one('[data-anim="shine"]');
        if (shine) {
          gsap.fromTo(
            shine,
            { xPercent: -160 },
            { xPercent: 260, duration: 1.3, ease: "power2.inOut", repeat: -1, repeatDelay: 3, delay: 2.6 },
          );
        }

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

        const wings = one('[data-anim="wings"]');
        if (wings) {
          const st = { trigger: wings, start: "top 88%" };
          gsap.from(q('[data-anim="wing-left"]'), { x: -70, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: st });
          gsap.from(q('[data-anim="wing-right"]'), { x: 70, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: st });
          gsap.from(q('[data-anim="logo"]'), {
            y: 18,
            opacity: 0,
            scale: 0.92,
            duration: 0.7,
            stagger: 0.09,
            delay: 0.35,
            ease: "back.out(1.6)",
            scrollTrigger: st,
          });
        }

        const facts = one('[data-anim="facts"]');
        if (facts) {
          gsap.from(q('[data-anim="fact"]'), {
            y: 22,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: facts, start: "top 92%" },
          });
        }
      });
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
