import Image from "next/image";
import { RevealMotion } from "@/components/motion/RevealMotion";
import { CtaButton } from "@/components/ui/CtaButton";
import { catalystInfo } from "@/data/catalyst";
import { projectsInfo, type Project } from "@/data/projects";

/**
 * "Projects & Achievements". Cards follow the Catalyst engagement dashboard:
 *
 *   Projects & Achievements           (centered, like "What is uGSOT Catalyst?")
 *   What you'll build along the way: 100+ projects …
 *   [card][card][card][card] → scrolls endlessly within the content width,
 *                              pauses on hover
 *
 * Closes the page with the final Register now CTA.
 */
export function ProjectsShowcase() {
  const p = projectsInfo;

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-paper">
      <RevealMotion className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        {/* Heading: centered, same treatment as "What is uGSOT Catalyst?" */}
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="projects-title"
            className="font-display text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[56px]"
          >
            <span className="block overflow-hidden pb-[0.1em]">
              <span data-reveal-mask className="block">
                {p.heading.lead} <span className="text-brand">{p.heading.brand}</span>
              </span>
            </span>
          </h2>
          <p data-reveal className="mt-5 text-base leading-relaxed tracking-[-0.01em] text-ink/60 sm:text-lg sm:leading-[30px]">
            {p.intro.before}
            <span className="font-semibold text-brand">
              <span data-count-to="100">100</span>+ projects
            </span>
            {p.intro.after}
          </p>
        </div>

        {/* Endless card row, kept within the page's content width */}
        <div
          data-reveal
          className="group/marquee relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_40px,#000_calc(100%-40px),transparent)] motion-reduce:overflow-x-auto lg:mt-12"
        >
          <ul className="flex w-max animate-marquee gap-[18px] py-3 group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none">
            {[...p.projects, ...p.projects].map((project, i) => (
              <ProjectCard key={`${project.title}-${i}`} project={project} hidden={i >= p.projects.length} />
            ))}
          </ul>
        </div>

        {/* Final CTA for the page */}
        <div data-reveal className="mt-10 flex flex-col items-center text-center lg:mt-12">
          <CtaButton href="#register" variant="dark" size="lg" data-track="cta_click_projects">
            Register now
          </CtaButton>
          <p className="mt-4 max-w-md text-sm text-ink/55">{catalystInfo.ctaNote}</p>
        </div>
      </RevealMotion>
    </section>
  );
}

/** One project card. The duplicate set (for the loop) is hidden from screen readers. */
function ProjectCard({ project, hidden }: { project: Project; hidden: boolean }) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className="group flex w-[270px] shrink-0 flex-col gap-4 rounded-lg bg-white p-4 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgb(15_15_30/0.10)] sm:w-[314px]"
    >
      <div className="relative h-[150px] overflow-hidden rounded-md bg-white sm:h-[179px]">
        <Image
          src={project.image}
          alt={hidden ? "" : project.title}
          fill
          sizes="314px"
          unoptimized
          // Load up front: cards slide into view, so lazy loading would show blanks
          loading="eager"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div>
        <h4 className="line-clamp-2 text-[13px] font-medium leading-snug tracking-[-0.31px] text-ink">{project.title}</h4>
        <p className="mt-2 line-clamp-3 text-[11.5px] leading-snug text-ink/70">{project.description}</p>
      </div>
    </li>
  );
}
