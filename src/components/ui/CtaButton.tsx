import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * CTA in the uGSOT Catalyst site style: 4px corners, label on the left,
 * a square arrow tile (↗) on the right that nudges up-right on hover.
 */

type Variant = "light" | "dark" | "brand";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, { button: string; tile: string; shine: string }> = {
  /** White button, black tile: for the red hero (matches the Catalyst hero CTA). */
  light: { button: "bg-white text-ink hover:bg-white/90", tile: "bg-ink text-white", shine: "via-ink/10" },
  /** Black button, white tile: for white surfaces like the navbar. */
  dark: { button: "bg-ink text-white hover:bg-ink-700", tile: "bg-white text-ink", shine: "via-white/20" },
  /** Red button, black tile. */
  brand: { button: "bg-brand text-white hover:bg-brand-dark", tile: "bg-ink text-white", shine: "via-white/25" },
};

const sizes: Record<Size, { button: string; tile: string; icon: string }> = {
  sm: { button: "h-9 gap-3 pl-3.5 pr-1 text-[13px]", tile: "size-7", icon: "size-3" },
  md: { button: "h-11 gap-4 pl-5 pr-1.5 text-sm", tile: "size-8", icon: "size-3.5" },
  lg: { button: "h-14 gap-5 pl-6 pr-2 text-base", tile: "size-10", icon: "size-4" },
};

export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: Size;
  className?: string;
  fullWidth?: boolean;
  /** Adds a light sweep layer (animated by HeroMotion via data-anim="shine"). */
  shine?: boolean;
};

export function CtaButton({
  variant = "light",
  size = "md",
  fullWidth,
  shine,
  className = "",
  children,
  ...rest
}: Props) {
  const v = variants[variant];
  const s = sizes[size];
  return (
    <Link
      {...rest}
      className={`group relative inline-flex items-center justify-between overflow-hidden rounded-[4px] font-semibold tracking-tight transition-colors duration-300 ease-cinematic focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${v.button} ${s.button} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      {shine && (
        <span
          aria-hidden
          data-anim="shine"
          className={`pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[160%] skew-x-[-20deg] bg-gradient-to-r from-transparent to-transparent ${v.shine}`}
        />
      )}
      <span className="relative">{children}</span>
      <span className={`relative grid shrink-0 place-items-center rounded-[2px] ${v.tile} ${s.tile}`}>
        <ArrowUpRight
          className={`${s.icon} transition-transform duration-300 ease-cinematic group-hover:-translate-y-0.5 group-hover:translate-x-0.5`}
        />
      </span>
    </Link>
  );
}
