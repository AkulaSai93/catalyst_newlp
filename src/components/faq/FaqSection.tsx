import { FaqList } from "@/components/faq/FaqList";
import { RevealMotion } from "@/components/motion/RevealMotion";
import type { Masterclass } from "@/data/masterclass";
import { catalystFaqs, masterclassFaqs } from "@/data/site";

/**
 * FAQs, in the Catalyst site's style:
 *   Left:  "Got Questions? / We've Got Answers" (stays in view while scrolling)
 *   Right: accordion (masterclass questions first, then Catalyst ones)
 * On mobile: heading → questions.
 */
export function FaqSection({ masterclass }: { masterclass: Masterclass }) {
  const items = [...masterclassFaqs(masterclass), ...catalystFaqs];

  return (
    <section id="faqs" aria-labelledby="faq-heading" className="bg-paper">
      <RevealMotion className="mx-auto flex max-w-6xl flex-col items-start gap-10 px-4 py-14 sm:px-6 lg:flex-row lg:gap-20 lg:px-8 lg:py-20">
        {/* Heading */}
        <div className="w-full lg:sticky lg:top-24 lg:basis-[26rem] lg:shrink-0">
          <h2
            id="faq-heading"
            className="flex flex-col font-display text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[56px]"
          >
            <span data-reveal className="whitespace-nowrap">
              Got Questions?
            </span>
            <span data-reveal className="whitespace-nowrap font-accent font-light text-brand">
              We&apos;ve Got Answers
            </span>
          </h2>
        </div>

        {/* Questions */}
        <div className="w-full lg:flex-1">
          <div data-reveal>
            <FaqList items={items} />
          </div>
        </div>
      </RevealMotion>
    </section>
  );
}
