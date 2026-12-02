import { RevealMotion } from "@/components/motion/RevealMotion";
import type { Masterclass } from "@/data/masterclass";

/**
 * Fold 2: "About this masterclass". Minimal and editorial:
 *
 *   [ About this masterclass ]      [ short description ]
 *   ─────────────────────────────────────────────────────
 *   What you'll learn
 *   01 ...   │ 02 ...   │ 03 ...   │ 04 ...
 *
 * Only the heading, overview and learning outcomes are shown here.
 */
export function MasterclassDetails({ masterclass: mc }: { masterclass: Masterclass }) {
  const d = mc.details;

  return (
    <section id="details" aria-labelledby="details-title" className="bg-paper">
      <RevealMotion className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {/* Heading + description */}
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2
            id="details-title"
            className="font-display text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[56px]"
          >
            <span className="block overflow-hidden pb-[0.1em]">
              <span data-reveal-mask className="block">
                About this
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <span data-reveal-mask className="block text-brand">
                masterclass
              </span>
            </span>
          </h2>

          <div className="space-y-3 lg:pb-2">
            {d.overview.map((p) => (
              <p key={p} data-reveal className="max-w-lg text-base leading-relaxed text-ink/60 sm:text-lg">
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* What you'll learn */}
        <div className="mt-10 lg:mt-14">
          <p data-reveal className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/45">
            What you&apos;ll learn
          </p>

          <ol className="mt-6 grid grid-cols-2 border-t border-ink/10 lg:grid-cols-4">
            {d.learningOutcomes.map((item, i) => (
              <li
                key={item}
                data-reveal
                className="border-b border-ink/10 py-7 pr-4 odd:border-r odd:pl-0 even:pl-5 lg:border-b-0 lg:border-r lg:px-6 lg:py-10 lg:first:pl-0 lg:last:border-r-0 lg:odd:pl-6 lg:even:pl-6 lg:[&:first-child]:pl-0"
              >
                <span className="block font-display text-4xl font-semibold tracking-[-0.04em] text-brand sm:text-5xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-4 block text-base font-medium leading-snug text-ink sm:text-lg">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </RevealMotion>
    </section>
  );
}
