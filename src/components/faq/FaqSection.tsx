import { FaqList } from "@/components/faq/FaqList";
import { RevealMotion } from "@/components/motion/RevealMotion";
import { CtaButton } from "@/components/ui/CtaButton";
import type { Masterclass } from "@/data/masterclass";
import { catalystFaqs, faqCard, masterclassFaqs } from "@/data/site";

/**
 * FAQs, in the Catalyst site's layout:
 *   Left:  "Got Questions? / We've Got Answers" + a CTA card with a pink fade
 *   Right: accordion (masterclass questions first, then Catalyst ones)
 */
export function FaqSection({ masterclass }: { masterclass: Masterclass }) {
  const items = [...masterclassFaqs(masterclass), ...catalystFaqs];

  return (
    <section id="faqs" aria-labelledby="faq-heading" className="bg-paper">
      <RevealMotion className="mx-auto flex max-w-6xl flex-col items-start gap-12 px-4 py-14 sm:px-6 lg:flex-row lg:gap-20 lg:px-8 lg:py-20">
        {/* Intro */}
        <div className="flex w-full flex-col justify-between gap-10 lg:basis-[26rem] lg:shrink-0 lg:self-stretch">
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

          <div data-reveal className="relative w-full max-w-[25.9375rem] overflow-hidden rounded-3xl bg-white p-8">
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.5)_50%,rgba(247,135,141,0.6)_75%,rgba(247,135,141,0.7)_100%)]"
            />
            <div className="relative z-10 flex max-w-[20.625rem] flex-col items-start gap-7">
              <div>
                <h3 className="mb-2 font-display text-[30px] font-semibold leading-tight tracking-[-0.02em] text-ink">
                  {faqCard.title}
                </h3>
                <p className="font-display text-base leading-[1.4] text-black/70">{faqCard.body}</p>
              </div>
              <CtaButton href="#register" variant="dark" size="md" data-track="cta_click_faq">
                Register now
              </CtaButton>
            </div>
          </div>
        </div>

        {/* Questions */}
        <div data-reveal className="w-full lg:flex-1">
          <FaqList items={items} />
        </div>
      </RevealMotion>
    </section>
  );
}
