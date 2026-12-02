import Image from "next/image";
import type { CompanyLogo } from "@/data/masterclass";

/**
 * Renders a company logo at a fixed height (pass Tailwind height classes).
 * When the logo has a `crop`, the image is scaled up inside a clipped box so
 * only the visible artwork shows, which keeps logos with built-in whitespace
 * the same size as the others.
 */
export function LogoMark({ logo, heightClass = "h-4 sm:h-6" }: { logo: CompanyLogo; heightClass?: string }) {
  if (!logo.crop) {
    return (
      <Image src={logo.src} alt={logo.name} width={240} height={60} unoptimized className={`${heightClass} w-auto`} />
    );
  }
  const { left, top, width, height, aspect } = logo.crop;
  return (
    <span
      className={`relative block overflow-hidden ${heightClass}`}
      style={{ aspectRatio: String((width * aspect) / height) }}
    >
      <Image
        src={logo.src}
        alt={logo.name}
        width={1200}
        height={Math.round(1200 / aspect)}
        unoptimized
        className="absolute max-w-none"
        style={{
          width: `${100 / width}%`,
          height: `${100 / height}%`,
          left: `${(-left / width) * 100}%`,
          top: `${(-top / height) * 100}%`,
        }}
      />
    </span>
  );
}
