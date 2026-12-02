import Image from "next/image";
import Link from "next/link";
import { CtaButton } from "@/components/ui/CtaButton";

// Dark-on-light lockup (the Catalyst site only ships a white version).
const LOGO = "https://engagement-session-for-catalyst.vercel.app/images/logos/upgrad-catalyst.png";

/**
 * Masterclass navbar: logo and one CTA. Kept deliberately minimal because
 * this is a campaign page: every extra link is a leak from registration.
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

        <CtaButton href="#register" variant="dark" size="sm" data-track="cta_click_nav">
          Register now
        </CtaButton>
      </div>
    </header>
  );
}
