"use client";

import { useId, useState } from "react";
import type { Faq } from "@/data/site";

/**
 * Accordion styled like the Catalyst site's FAQ: hairline dividers, 15px
 * questions, a red "+" that turns into "×" when open, and a smooth height
 * transition using a grid-rows trick. The first question starts open.
 */
export function FaqList({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <div className="w-full border-t border-[#e5e5e5]">
      {items.map((item, i) => {
        const isOpen = open === i;
        const qId = `${base}-q${i}`;
        const aId = `${base}-a${i}`;
        return (
          <div key={item.q} className="border-b border-[#e5e5e5]">
            <h3>
              <button
                type="button"
                id={qId}
                aria-expanded={isOpen}
                aria-controls={aId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left font-display text-[15px] font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {item.q}
                <span
                  aria-hidden
                  className={`shrink-0 text-brand transition-transform duration-300 ease-cinematic ${isOpen ? "rotate-45" : ""}`}
                >
                  <svg viewBox="0 0 16 16" className="size-4" fill="none">
                    <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={aId}
              role="region"
              aria-labelledby={qId}
              className={`grid transition-[grid-template-rows] duration-300 ease-cinematic ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-[39.625rem] pb-5 font-display text-[15px] leading-[1.65] text-[#555]">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
