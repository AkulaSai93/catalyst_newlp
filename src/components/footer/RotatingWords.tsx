"use client";

import { useEffect, useState } from "react";

/**
 * Cycles through words inside the red box, sliding each one up, like the
 * Catalyst site's footer. Shows the first word, static, for reduced motion.
 */
export function RotatingWords({ words, interval = 1800 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setVisible(false);
      window.setTimeout(() => {
        setI((n) => (n + 1) % words.length);
        setVisible(true);
      }, 250);
    }, interval);
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className="inline-flex items-center overflow-hidden bg-brand px-4 py-0.5 font-accent text-[clamp(1.375rem,3.2vw,3rem)] font-medium text-white">
      <span
        aria-live="polite"
        className={`inline-block whitespace-nowrap transition-all duration-300 ease-cinematic ${
          visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        {words[i]}
      </span>
    </span>
  );
}
