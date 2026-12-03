import Image from "next/image";
import { RevealMotion } from "@/components/motion/RevealMotion";
import { LogoMark } from "@/components/ui/LogoMark";
import type { Masterclass } from "@/data/masterclass";

/**
 * Speaker, right after the hero. A dark split card:
 *
 *   [ photo on a red glow ]   Meet your speaker
 *                             Shruti Grover
 *                             Software Engineer at Microsoft
 *                             - - - - - - - - - - - - - - -
 *                             [Microsoft] [Flipkart] [Visa]
 *
 * The photo has its own background, so it sits in a plain 8px-cornered frame.
 * Mobile: photo on top, text below.
 */
export function SpeakerSection({
  masterclass: mc,
}: {
  masterclass: Masterclass;
}) {
  const { speaker } = mc;
  const logos = speaker.companyLogos ?? [];

  return (
    <section id="speaker" aria-labelledby="speaker-name" className="bg-paper">
      {/* Full-width band on the page background with square corners. */}
      <div className="relative isolate overflow-hidden bg-paper">
        <RevealMotion className="mx-auto max-w-6xl px-4 pb-2 pt-12 sm:px-6 lg:px-8 lg:py-16">
          <div
            data-reveal
            className="relative isolate grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center"
          >
            {/* Red glow behind the photo */}
            <div
              aria-hidden
              className="absolute -z-10 left-1/2 top-0 size-[520px] -translate-x-1/2 -translate-y-1/4 rounded-full bg-[radial-gradient(closest-side,rgba(230,22,31,0.16),rgba(230,22,31,0.05)_60%,transparent)] lg:left-[22%] lg:top-1/2 lg:-translate-y-1/2"
            />

            {/* Photo */}
            <div className="relative mx-auto w-full max-w-[340px] pb-8 lg:mx-0 lg:max-w-[380px] lg:pb-0">
              <Image
                src={speaker.photo}
                alt={speaker.name}
                width={400}
                height={400}
                unoptimized
                className="aspect-square w-full rounded-lg object-cover"
              />
            </div>

            {/* Text */}
            <div className="px-2 text-center sm:px-10 lg:py-14 lg:pl-4 lg:pr-14 lg:text-left">
              <p
                data-reveal
                className="font-accent text-lg font-light text-brand sm:text-xl"
              >
                Meet your speaker
              </p>
              <h2
                id="speaker-name"
                data-reveal
                className="mt-2 font-display text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[56px]"
              >
                {speaker.name}
              </h2>
              <p
                data-reveal
                className="mt-3 text-base italic text-ink/60 sm:text-lg"
              >
                {speaker.designation}
                {speaker.organisation && (
                  <>
                    {" "}
                    at{" "}
                    <span className="font-semibold not-italic text-ink">
                      {speaker.organisation}
                    </span>
                  </>
                )}
              </p>

              {logos.length > 0 && (
                <div
                  data-reveal
                  className="mt-7 border-t border-dashed border-ink/15 pt-7"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/45">
                    Speaker&apos;s experience
                  </p>
                  <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-4 sm:gap-x-10 lg:justify-start">
                    {logos.map((logo) => (
                      <li
                        key={logo.name}
                        data-reveal-pop
                        className="grid h-12 place-items-center"
                      >
                        <LogoMark logo={logo} heightClass="h-[18px] sm:h-8" />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </RevealMotion>
      </div>
    </section>
  );
}
