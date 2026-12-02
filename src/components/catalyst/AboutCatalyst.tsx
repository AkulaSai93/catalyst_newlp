import Image from "next/image";
import { RevealMotion } from "@/components/motion/RevealMotion";
import { CtaButton } from "@/components/ui/CtaButton";
import { catalystInfo, type Benefit, type BenefitTone } from "@/data/catalyst";

/**
 * Fold 3: "What is uGSOT Catalyst?". Built to the Figma frame
 * "Catalyst / 1961:2277". Same on every masterclass page; content comes from
 * the central src/data/catalyst.ts.
 *
 * Desktop (1088px content, 4 columns, cards 364px tall, 12px radius):
 *   [   ₹1 Cr (wide)   ][ 350+ ][ Top 20% ]
 *   [ GitHub ][ AI ][ ProjectBuilder (wide) ]
 * Illustrations use the Figma positions on desktop and stack under the text
 * on tablet/mobile.
 */
export function AboutCatalyst() {
  const c = catalystInfo;

  return (
    <section id="catalyst" aria-labelledby="catalyst-title" className="bg-paper">
      <RevealMotion className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="catalyst-title"
            className="font-display text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[56px]"
          >
            <span className="block overflow-hidden pb-[0.1em]">
              <span data-reveal-mask className="block">
                {c.heading.lead} <span className="text-brand">{c.heading.brand}</span>
              </span>
            </span>
          </h2>
          <p data-reveal className="mt-5 text-base leading-relaxed tracking-[-0.01em] text-ink/60 sm:text-lg sm:leading-[30px]">
            {c.intro.before}
            <span className="font-semibold text-brand">{c.intro.highlight}</span>
            {c.intro.after}
          </p>
        </div>

        {/* Bento */}
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {c.benefits.map((b) => (
            <BenefitCard key={b.key} benefit={b} />
          ))}
        </ul>

        {/* CTA */}
        <div data-reveal className="mt-10 flex flex-col items-center text-center lg:mt-12">
          <CtaButton href="#register" variant="dark" size="lg" data-track="cta_click_catalyst">
            Register now
          </CtaButton>
          <p className="mt-4 max-w-md text-sm leading-5 text-ink/55">{c.ctaNote}</p>
        </div>
      </RevealMotion>
    </section>
  );
}

/* Card ------------------------------------------------------------- */

const toneBg: Record<BenefitTone, string> = {
  pink: "bg-[#fce9eb]",
  blue: "bg-[#edf3fd]",
  cream: "bg-[#fdf5ea]",
  mint: "bg-[#ecf7f0]",
  lavender: "bg-[#f3effc]",
  dark: "bg-[#141418]",
};

function BenefitCard({ benefit: b }: { benefit: Benefit }) {
  const base = `group relative flex flex-col overflow-hidden rounded-xl ${toneBg[b.tone]} lg:h-[364px]`;

  if (b.key === "hackathon") return <HackathonCard b={b} className={base} />;
  if (b.key === "projectbuilder") return <ProjectBuilderCard b={b} className={base} />;

  return (
    <li data-reveal className={base}>
      <SmallCardText b={b} />
      <SmallCardImage b={b} />
    </li>
  );
}

/** Headline + red value box + description, as on the 260px cards. */
function SmallCardText({ b }: { b: Benefit }) {
  return (
    <div className="relative z-10 p-6 lg:w-[260px]">
      <h3 className="font-display text-[22.4px] font-semibold leading-[24.64px] tracking-[-0.87px] text-ink">
        {b.headline}
      </h3>
      <p className="mt-2">
        <ValueBox value={b.value} />
      </p>
      <p className="mt-3 text-sm leading-[22.75px] tracking-[-0.15px] text-ink/65">{b.description}</p>
    </div>
  );
}

function ValueBox({ value, dark }: { value: string; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-md bg-brand px-2.5 font-display font-semibold text-white ${
        dark ? "h-[41px] text-[28px] tracking-[-0.46px]" : "h-9 text-[23.2px] tracking-[-0.76px]"
      }`}
    >
      <span>
        <CountValue value={value} />
      </span>
    </span>
  );
}

/** Each small card places its illustration the way the Figma frame does. */
function SmallCardImage({ b }: { b: Benefit }) {
  const img = b.image;
  const hover = "transition-transform duration-500 ease-cinematic group-hover:-translate-y-1.5";

  switch (b.key) {
    case "classes":
      return (
        <div className="mt-auto px-6 pb-[22px]">
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            unoptimized={img.src.startsWith("http")}
            className={`h-auto w-full max-w-[300px] rounded-md object-cover lg:h-[141px] lg:w-[212px] ${hover}`}
          />
        </div>
      );
    case "internship":
      // Figma crops this export to a 144×134 box at the bottom-right
      return (
        <div className={`relative mt-auto mr-[30px] h-[134px] w-[144px] self-end overflow-hidden ${hover}`}>
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            unoptimized={img.src.startsWith("http")}
            className="absolute left-[-19.57%] top-0 h-full w-[139.13%] max-w-none"
          />
        </div>
      );
    case "github":
      return (
        <div className="mt-auto px-6 pb-4">
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            unoptimized={img.src.startsWith("http")}
            className={`h-[146px] w-[218px] object-cover ${hover}`}
          />
        </div>
      );
    case "ai":
      return (
        <div className="relative mt-auto h-[170px]">
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            unoptimized={img.src.startsWith("http")}
            className={`absolute bottom-[-5px] left-1/2 h-[187px] w-[186px] -translate-x-1/2 object-contain lg:left-[37px] lg:translate-x-0 ${hover}`}
          />
        </div>
      );
    default:
      return null;
  }
}

/** ₹1 Cr card: "Build. Compete." / "Win. [₹1 Cr]" with the tilted trophy. */
function HackathonCard({ b, className }: { b: Benefit; className: string }) {
  const [before, after] = b.highlight ? b.description.split(b.highlight) : [b.description, ""];
  return (
    <li data-reveal className={`${className} sm:col-span-2 lg:justify-center`}>
      <div className="relative z-10 p-6 sm:p-7 lg:w-[330px] lg:py-0 lg:pr-0">
        <h3 className="font-display text-[34px] font-medium leading-[1.15] tracking-[-0.42px] text-ink sm:whitespace-nowrap sm:text-[40px]">
          {b.headline}
        </h3>
        <p className="mt-3 flex items-center gap-2 font-display text-[34px] font-medium leading-none tracking-[-0.42px] sm:text-[40px]">
          {b.valueLead && <span className="text-[#e7000b]">{b.valueLead}</span>}
          <span className="inline-block bg-[#e7000b] px-2.5 py-1 font-bold text-white">
            <CountValue value={b.value} />
          </span>
        </p>
        <p className="mt-5 text-[15.4px] leading-snug text-[#1e2022] lg:max-w-[268px]">
          {before}
          {b.highlight && <span className="font-medium text-[#e7000b]">{b.highlight}</span>}
          {after}
        </p>
      </div>

      <Image
        src={b.image.src}
        alt={b.image.alt}
        width={b.image.width}
        height={b.image.height}
        unoptimized={b.image.src.startsWith("http")}
        className="relative -mb-10 -mr-3 w-[220px] rotate-[-8.81deg] self-end transition-transform duration-500 ease-cinematic group-hover:-translate-y-1.5 group-hover:rotate-[-11deg] sm:w-[250px] lg:absolute lg:left-[295px] lg:top-[103px] lg:m-0 lg:w-[274px]"
      />
    </li>
  );
}

/** ProjectBuilder Pro card: dark with a lime glow, dashboard bleeding off the edge. */
function ProjectBuilderCard({ b, className }: { b: Benefit; className: string }) {
  return (
    <li data-reveal className={`${className} sm:col-span-2 lg:justify-center`}>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-[100px] left-[177px] size-80 rounded-full bg-[rgb(212_245_107/0.1)] blur-[64px]"
      />
      <div className="relative z-10 p-6 sm:p-7 lg:w-[260px] lg:py-0 lg:pr-0">
        <h3 className="font-display text-[28px] font-semibold leading-[30.8px] tracking-[-0.46px] text-white">
          {b.headline}
        </h3>
        <p className="mt-2">
          <ValueBox value={b.value} dark />
        </p>
        <p className="mt-3 max-w-[300px] text-sm leading-[22.75px] tracking-[-0.15px] text-white/65 lg:w-[223px]">
          {b.description}
        </p>
      </div>

      <Image
        src={b.image.src}
        alt={b.image.alt}
        width={b.image.width}
        height={b.image.height}
        unoptimized={b.image.src.startsWith("http")}
        className="relative z-10 ml-6 mt-2 h-auto w-[calc(100%-24px)] max-w-[520px] rounded-tl-lg object-cover object-left-top transition-transform duration-500 ease-cinematic group-hover:-translate-y-1 sm:ml-7 lg:absolute lg:left-[288px] lg:top-[186px] lg:m-0 lg:h-[180px] lg:w-[257px]"
      />
    </li>
  );
}

/** Wraps the first number in a value (e.g. "350+", "Top 20%") so it can count up. */
function CountValue({ value }: { value: string }) {
  const m = value.match(/^(\D*?)(\d[\d,]*)(.*)$/);
  if (!m || Number(m[2].replace(/,/g, "")) < 10) return <>{value}</>;
  const [, before, num, after] = m;
  return (
    <>
      {before}
      <span data-count-to={num.replace(/,/g, "")} className="tabular-nums">
        {num}
      </span>
      {after}
    </>
  );
}
