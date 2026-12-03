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
                className="font-accent text-[26px] font-light leading-tight text-brand sm:text-[32px]"
              >
                Meet your Instructor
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

              {speaker.linkedin && (
                <a
                  data-reveal
                  href={speaker.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${speaker.name} on LinkedIn`}
                  className="mt-5 inline-flex items-center gap-2.5 rounded-[4px] bg-white py-1.5 pl-1.5 pr-3.5 text-sm font-medium text-ink ring-1 ring-ink/10 transition-colors duration-200 hover:ring-[#0A66C2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A66C2]"
                >
                  <LinkedInLogo />
                  View LinkedIn profile
                </a>
              )}

              {logos.length > 0 && (
                <div
                  data-reveal
                  className="mt-7 border-t border-dashed border-ink/15 pt-7"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/45">
                    Professional Experience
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

function LinkedInLogo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-7 shrink-0 rounded-[3px]">
      <rect width="24" height="24" rx="3" fill="#0A66C2" />
      <path
        fill="#fff"
        d="M7.1 9.6H4.9v9.1h2.2V9.6Zm-1.1-3.7a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm13.1 7.4c0-2.4-1.3-3.9-3.4-3.9-1.2 0-2 .6-2.4 1.3V9.6H11v9.1h2.2v-4.8c0-1.3.6-2.1 1.7-2.1 1 0 1.5.7 1.5 2.1v4.8h2.2v-5.4Z"
      />
    </svg>
  );
}
