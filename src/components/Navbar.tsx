import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CtaButton } from "@/components/ui/CtaButton";

// Dark-on-light lockup (the Catalyst site only ships a white version).
const LOGO = "https://engagement-session-for-catalyst.vercel.app/images/logos/upgrad-catalyst.png";
const CATALYST_URL = "https://sot.upgrad.com/catalyst";

/**
 * Masterclass navbar. Kept deliberately light (logo, one exit link, one CTA)
 * because this is a campaign page: every extra link is a leak from registration.
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/[0.07] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="upGrad School of Technology × Catalyst" className="shrink-0">
          <Image
            src={LOGO}
            alt="upGrad School of Technology × Catalyst"
            width={748}
            height={135}
            priority
            className="h-6 w-auto sm:h-7"
          />
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-2 sm:gap-6">
          <a
            href={CATALYST_URL}
            target="_blank"
            rel="noopener"
            className="hidden items-center gap-1.5 font-display text-[15px] text-ink/70 transition-colors duration-300 ease-cinematic hover:text-brand sm:inline-flex"
          >
            Explore Catalyst
            <ArrowUpRight className="size-3.5" />
          </a>
          <CtaButton href="#register" variant="dark" size="sm" data-track="cta_click_nav">
            Register now
          </CtaButton>
        </nav>
      </div>
    </header>
  );
}
