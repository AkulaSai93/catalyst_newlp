import Image from "next/image";
import type { ReactNode } from "react";
import { RotatingWords } from "@/components/footer/RotatingWords";
import { RevealMotion } from "@/components/motion/RevealMotion";
import { CtaButton } from "@/components/ui/CtaButton";
import { footerInfo } from "@/data/site";

/**
 * Footer in the Catalyst site's style: a dark panel with big rounded top
 * corners holding the closing CTA, the giant wordmark, the tagline with a
 * rotating red word box, logo + socials, and the disclaimer.
 */
export function Footer() {
  const f = footerInfo;

  return (
    <footer className="bg-paper pt-6">
      <div className="overflow-hidden rounded-t-[clamp(1.75rem,7vw,6.25rem)] bg-[#1b1b1f]">
        <RevealMotion className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-10 min-[900px]:gap-12 min-[900px]:p-14">
          {/* Closing CTA */}
          <div data-reveal className="flex max-w-[45.25rem] flex-col items-center gap-[30px] text-center">
            <h2 className="flex flex-col items-center font-display text-[clamp(1.75rem,3.6vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white">
              {f.heading.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
            <div className="flex flex-col items-center gap-[18px]">
              <CtaButton href="#register" variant="light" size="md" data-track="cta_click_footer">
                Register now
              </CtaButton>
              <p className="font-display text-[13px] text-[#e5e5e5]">
                {f.audience.before}
                <span className="text-brand">{f.audience.highlight}</span>
                {f.audience.after}
              </p>
            </div>
          </div>

          {/* Giant wordmark */}
          <div data-reveal aria-hidden className="relative hidden w-full max-w-[71.875rem] min-[900px]:block">
            <Image
              src={f.watermark.src}
              alt=""
              width={f.watermark.width}
              height={f.watermark.height}
              unoptimized
              className="h-auto w-full"
            />
          </div>

          {/* Tagline */}
          <div data-reveal className="flex flex-col items-center gap-3 text-center">
            <p className="max-w-[56rem] font-display text-[clamp(1.625rem,3.6vw,3.25rem)] font-medium leading-[1.2] tracking-[-0.01em] text-white">
              {f.tagline}
            </p>
            <RotatingWords words={f.rotatingWords} />
          </div>

          {/* Logo + socials */}
          <div data-reveal className="flex flex-col items-center gap-7">
            <Image
              src={f.logo.src}
              alt="upGrad School of Technology"
              width={f.logo.width}
              height={f.logo.height}
              unoptimized
              className="h-9 w-auto max-w-full object-contain sm:h-12 lg:h-14"
            />
            <ul className="flex list-none items-center gap-6">
              {f.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="block text-white/90 transition-colors duration-300 ease-cinematic hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                  >
                    <SocialIcon name={s.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer */}
          <div data-reveal className="w-full border-t border-white/15 pt-8">
            <p className="mx-auto max-w-3xl text-center font-display text-[13px] leading-relaxed text-white/55">
              {f.disclaimer}
            </p>
          </div>
        </RevealMotion>
      </div>
    </footer>
  );
}

function SocialIcon({ name }: { name: (typeof footerInfo.socials)[number]["label"] }) {
  const paths: Record<typeof name, ReactNode> = {
    Facebook: (
      <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z" />
    ),
    Instagram: (
      <path
        fillRule="evenodd"
        d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 1.9a3.9 3.9 0 0 0-3.9 3.9v8.4a3.9 3.9 0 0 0 3.9 3.9h8.4a3.9 3.9 0 0 0 3.9-3.9V7.8a3.9 3.9 0 0 0-3.9-3.9H7.8ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.9a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Zm5.3-3.4a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z"
      />
    ),
    X: <path d="M17.5 3h3.1l-6.8 7.8L21.8 21h-6.3l-4.9-6.4L4.9 21H1.8l7.3-8.3L1.6 3h6.4l4.4 5.9L17.5 3zm-1.1 16.1h1.7L7.2 4.8H5.4l11 14.3z" />,
    LinkedIn: (
      <path d="M20.4 2H3.6C2.7 2 2 2.7 2 3.6v16.8c0 .9.7 1.6 1.6 1.6h16.8c.9 0 1.6-.7 1.6-1.6V3.6c0-.9-.7-1.6-1.6-1.6zM8 19H5V9.5h3V19zM6.5 8.2a1.7 1.7 0 1 1 0-3.5 1.7 1.7 0 0 1 0 3.5zM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5S12.8 13 12.8 14.3V19h-3V9.5h2.9v1.3c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.6 2 3.6 4.7V19z" />
    ),
    YouTube: (
      <path d="M21.6 7.2s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C15.9 4 12 4 12 4s-3.9 0-6.8.3c-.4 0-1.3 0-2 .9-.6.6-.8 2-.8 2S2.2 8.8 2.2 10.5v1.6c0 1.6.2 3.3.2 3.3s.2 1.4.8 2c.8.8 1.8.8 2.2.9 1.6.2 6.6.3 6.6.3s3.9 0 6.8-.3c.4 0 1.3-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.3v-1.6c0-1.7-.2-3.3-.2-3.3zM9.9 14V8.6l5.2 2.7-5.2 2.7z" />
    ),
  };
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-6">
      {paths[name]}
    </svg>
  );
}
